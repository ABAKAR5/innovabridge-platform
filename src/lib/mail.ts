import nodemailer from "nodemailer";

type MailOptions = {
  to: string;
  subject: string;
  text: string;
};

/**
 * Send a transactional e-mail when SMTP is configured.
 * In development (or when SMTP is missing) the message is written to the
 * server console so the link remains retrievable without an e-mail provider.
 */
export async function sendMail({ to, subject, text }: MailOptions) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password) {
    console.log(`[MAIL:DEV] To: ${to}\nSubject: ${subject}\n${text}`);
    return { sent: false };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || "contact@innovabridge.org",
    to,
    subject,
    text,
  });

  return { sent: true };
}
