import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import MarkReadButton from "@/components/forms/MarkReadButton";

function replyLinks(contact: string, subject: string) {
  const emailMatch = contact.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const emailUrl = emailMatch ? `mailto:${emailMatch[0]}?subject=${encodeURIComponent(`Re: ${subject}`)}` : null;
  const isPhone = /^\+?[\d\s().-]{8,}$/.test(contact.trim());
  const digits = contact.replace(/\D/g, "");
  const whatsappUrl = isPhone && digits.length >= 8
    ? `https://wa.me/${digits}?text=${encodeURIComponent(`Bonjour, je fais suite à votre message « ${subject} ».`)}`
    : null;
  return { emailUrl, whatsappUrl };
}

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const params = await searchParams;
  const status = params.status === "read" || params.status === "unread" ? params.status : "all";
  const q = params.q?.trim();

  const messages = await prisma.contactMessage.findMany({
    where: {
      ...(status === "read" ? { isRead: true } : status === "unread" ? { isRead: false } : {}),
      ...(q
        ? {
            OR: [
              { senderName: { contains: q, mode: "insensitive" } },
              { subject: { contains: q, mode: "insensitive" } },
              { content: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  const unreadCount = await prisma.contactMessage.count({ where: { isRead: false } });

  return (
    <div>
      <PageHeader
        title="Messagerie Contact"
        subtitle={`${messages.length} message(s) affiché(s) — ${unreadCount} non lu(s).`}
      />

      <form method="get" className="mb-4 grid gap-2 rounded-xl border border-brand-gray bg-white p-4 md:grid-cols-4">
        <input name="q" defaultValue={q || ""} placeholder="Rechercher (nom, objet, contenu)" className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2" />
        <select name="status" defaultValue={status} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="all">Tous les messages</option>
          <option value="unread">Non lus</option>
          <option value="read">Lus</option>
        </select>
        <button type="submit" className="rounded-lg bg-brand-yellow px-3 py-2 text-sm font-bold text-brand-deep">Filtrer</button>
      </form>

      <div className="space-y-4">
        {messages.map((m) => {
          const { emailUrl, whatsappUrl } = replyLinks(m.senderContact, m.subject);
          return (
            <div key={m.id} className={`rounded-xl border border-brand-gray bg-white p-5 ${m.isRead ? "opacity-75" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-heading font-bold text-brand-deep">{m.subject}</h2>
                  <p className="text-xs text-slate-500">
                    {m.senderName} — {m.senderContact} — {m.createdAt.toLocaleString("fr-FR")}
                    {m.isRead && " — Lu"}
                  </p>
                </div>
                <MarkReadButton id={m.id} isRead={m.isRead} />
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-brand-deep/80">{m.content}</p>
              {(emailUrl || whatsappUrl) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {whatsappUrl && (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-turquoise px-3 py-1.5 text-xs font-bold text-white">
                      Répondre sur WhatsApp
                    </a>
                  )}
                  {emailUrl && (
                    <a href={emailUrl} className="rounded-full border border-brand-deep px-3 py-1.5 text-xs font-bold text-brand-deep">
                      Répondre par Email
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {messages.length === 0 && <p className="text-sm text-slate-500">Aucun message.</p>}
      </div>
    </div>
  );
}
