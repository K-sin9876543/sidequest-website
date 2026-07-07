import "server-only";
import { Resend } from "resend";

let client: Resend | undefined;

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return undefined;
  if (!client) client = new Resend(apiKey);
  return client;
}

// Best-effort notification email — a form submission should still succeed
// (it's already saved in Supabase) even if Resend isn't configured yet or a
// send fails, so errors here are logged, never thrown.
export async function sendAdminNotification(subject: string, lines: [string, string][]) {
  const resend = getResendClient();
  const to = process.env.ADMIN_NOTIFICATION_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!resend || !to || !from) {
    console.log(`[resend] skipped "${subject}" — Resend not fully configured`);
    return;
  }

  const html = `
    <div style="font-family: sans-serif; color: #111;">
      <h2 style="margin-bottom: 16px;">${subject}</h2>
      <table cellpadding="6" style="border-collapse: collapse;">
        ${lines
          .map(
            ([label, value]) =>
              `<tr><td style="font-weight: 600; vertical-align: top;">${label}</td><td>${value || "—"}</td></tr>`
          )
          .join("")}
      </table>
    </div>
  `;

  try {
    await resend.emails.send({ from, to, subject, html });
  } catch (error) {
    console.error("[resend] send failed", error);
  }
}
