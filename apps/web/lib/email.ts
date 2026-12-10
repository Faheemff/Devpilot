import nodemailer, { type Transporter } from "nodemailer";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function getTransporter(): Transporter | null {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user, pass },
  });
}

export async function sendAuthEmail(input: {
  to: string;
  subject: string;
  title: string;
  url: string;
}) {
  const transporter = getTransporter();
  if (!transporter) {
    throw new Error(
      "Email delivery is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD.",
    );
  }

  const emailFrom = process.env.EMAIL_FROM;
  if (!emailFrom) {
    throw new Error("Email delivery is not configured. Set EMAIL_FROM.");
  }

  const safeTitle = escapeHtml(input.title);
  const safeUrl = escapeHtml(input.url);

  await transporter.sendMail({
    from: emailFrom,
    to: input.to,
    subject: input.subject,
    text: `${input.title}\n\nContinue securely: ${input.url}`,
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#09090b;color:#fafafa;font-family:Arial,sans-serif;padding:32px"><main style="max-width:520px;margin:auto;background:#111114;border:1px solid #27272a;border-radius:12px;padding:28px"><p style="color:#a59eff;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">DevPilot AI</p><h1 style="font-size:22px">${safeTitle}</h1><p style="color:#a1a1aa;line-height:1.6">Use the secure link below to continue. If you did not request this email, you can ignore it.</p><p><a href="${safeUrl}" style="display:inline-block;background:#f4f3ff;border-radius:7px;color:#171622;font-weight:700;padding:12px 16px;text-decoration:none">Continue</a></p><p style="color:#71717a;font-size:11px;line-height:1.6">If the button does not work, copy this address into your browser:<br><span style="word-break:break-all">${safeUrl}</span></p></main></body></html>`,
  });
}
