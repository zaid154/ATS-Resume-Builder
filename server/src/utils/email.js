import nodemailer from "nodemailer";

export const sendEmail = async (options) => {
  const isConfigured =
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_PASS !== "your_gmail_app_password" &&
    process.env.SMTP_PASS !== "<password>";

  if (!isConfigured) {
    console.log("⚠️ SMTP not fully configured in environment variables. Simulating email dispatch:");
    console.log(`✉️ To: ${options.email}`);
    console.log(`✉️ Subject: ${options.subject}`);
    console.log(`✉️ Message: ${options.message}`);
    return { simulated: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_FROM || `"ATS Resume" <${process.env.SMTP_USER}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html,
    };

    return await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error("❌ SMTP Send Error:", err.message);
    return { error: err.message, simulated: true };
  }
};
