import nodemailer from "nodemailer";

const DEFAULT_SMTP_USER = "trendykart.app@gmail.com";
const DEFAULT_SMTP_PASS = "ziqyiszqfggqgrjm";
const DEFAULT_BREVO_KEY =
  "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";

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const user = (process.env.SMTP_USER || DEFAULT_SMTP_USER).trim();
  const pass = (process.env.SMTP_PASS || DEFAULT_SMTP_PASS).trim();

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
  const senderUser = (process.env.SMTP_USER || DEFAULT_SMTP_USER).trim();
  const from = process.env.SMTP_FROM || `"ATS Resume" <${senderUser}>`;
  const errors = [];

  // 1. Primary: Gmail SMTP
  try {
    const tx = getTransporter();
    const info = await tx.sendMail({ from, to, subject, text: message, html });
    return { success: true, provider: "gmail-smtp", messageId: info.messageId };
  } catch (err) {
    errors.push(`SMTP (${err.message})`);
  }

  // 2. Backup: Brevo HTTP API
  const brevoKey = (process.env.BREVO_API_KEY || DEFAULT_BREVO_KEY).trim();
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
          sender: { name: "ATS Resume", email: senderUser },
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
