import nodemailer from "nodemailer";

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  if (!user || !pass) return null;

  cachedTransporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return cachedTransporter;
}

export const sendEmail = async ({ email, subject, message, html }) => {
  const to = (email || "").trim();
  const senderUser = (process.env.SMTP_USER || "").trim();
  const from = process.env.SMTP_FROM || (senderUser ? `"ATS Resume" <${senderUser}>` : `"ATS Resume" <no-reply@atsresume.com>`);
  const errors = [];

  // 1. Primary: Gmail SMTP (if credentials configured in .env)
  try {
    const tx = getTransporter();
    if (tx) {
      const info = await tx.sendMail({ from, to, subject, text: message, html });
      return { success: true, provider: "gmail-smtp", messageId: info.messageId };
    }
  } catch (err) {
    errors.push(`SMTP (${err.message})`);
  }

  // 2. Backup: Brevo HTTP API
  const brevoKey = (process.env.BREVO_API_KEY || "").trim();
  if (brevoKey) {
    try {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": brevoKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "ATS Resume", email: process.env.BREVO_SENDER_EMAIL || "zaidm1323@gmail.com" },
          to: [{ email: to }],
          subject,
          textContent: message,
          htmlContent: html,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Brevo HTTP ${res.status}`);
      }
      const data = await res.json().catch(() => ({}));
      return { success: true, provider: "brevo", messageId: data?.messageId };
    } catch (err) {
      errors.push(`Brevo (${err.message})`);
    }
  }

  console.error(`Email delivery failed to ${to}: ${errors.join("; ")}`);
  return { success: false, errors };
};
