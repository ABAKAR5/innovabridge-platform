import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE_NAME, SESSION_COOKIE_SECURE } from "@/lib/session-cookie";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8,
  },
  cookies: {
    sessionToken: {
      name: SESSION_COOKIE_NAME,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: SESSION_COOKIE_SECURE,
      },
    },
  },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials, request) {
        const email = String(credentials?.email || "").trim().toLowerCase();
        const password = String(credentials?.password || "");
        if (!email || !password) return null;

        const ip = request?.headers?.get?.("x-forwarded-for")?.split(",")[0] || "unknown";
        const key = `${ip}:${email}`;
        if (!rateLimit(`login:${key}`, 5, 5 * 60 * 1000)) {
          throw new Error("TROP_DE_TENTATIVES");
        }

        const user = await prisma.user.findUnique({ where: { email } });
        // Always run bcrypt comparison to avoid user enumeration via timing.
        const hash = user?.passwordHash || "$2a$12$C6UzMDM.H6dfI/f/IKcEe.7rGkQe7BKr4o4rrf9YV6YNK0m3W8MK";
        const ok = await bcrypt.compare(password, hash);
        if (!user || !ok || !user.isActive) return null;

        return { id: user.id, name: user.fullName, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string; id?: string }).role = token.role as string;
        (session.user as { role?: string; id?: string }).id = token.id as string;
      }
      return session;
    },
  },
});
