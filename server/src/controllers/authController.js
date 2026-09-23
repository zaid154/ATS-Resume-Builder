import { User } from "../models/User.js";
import { signToken } from "../utils/token.js";
import { asyncHandler } from "../middleware/error.js";
import crypto from "crypto";
import { sendEmail } from "../utils/email.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ message: "An account with this email already exists" });
  }
  const user = await User.create({ name, email, password });
  const token = signToken(user._id);
  res.status(201).json({ token, user: user.toSafeJSON() });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const token = signToken(user._id);
  res.json({ token, user: user.toSafeJSON() });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user.toSafeJSON() });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email?.toLowerCase().trim() });
  if (!user) {
    return res.status(404).json({ message: "There is no account registered with that email address" });
  }

  // Generate 6-digit numeric OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

  user.resetPasswordToken = hashedOtp;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save({ validateBeforeSave: false });

  // Create reset link as well
  const clientUrls = (process.env.CLIENT_URL || "").split(",").map((s) => s.trim());
  const primaryClientUrl =
    clientUrls.find((u) => u.includes("vercel.app")) ||
    clientUrls[0] ||
    "https://ats-resume-builder-umber.vercel.app";
  const resetURL = `${primaryClientUrl}/reset-password/${otp}`;

  const message = `Hello,\n\nYour ATS Resume password reset verification code is: ${otp}\n\nThis code expires in 10 minutes. If you did not request a password reset, please ignore this message.`;

  const emailResult = await sendEmail({
    email: user.email,
    subject: `Your Verification Code: ${otp} - ATS Resume`,
    message,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Password Reset OTP</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7f6; margin: 0; padding: 40px 16px;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f7f6;">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 540px; background-color: #ffffff; border-radius: 20px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
                <tr>
                  <td style="background-color: #182E11; padding: 28px 24px; text-align: center;">
                    <h2 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px;">ATS <span style="font-weight: 400; font-style: italic; color: #A3E635;">Resume</span></h2>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 36px 28px;">
                    <h3 style="margin-top: 0; margin-bottom: 12px; font-size: 20px; color: #1e293b; font-weight: 600;">Password Reset Verification Code</h3>
                    <p style="font-size: 15px; line-height: 1.6; color: #475569; margin: 0 0 24px 0;">
                      Hello,<br><br>
                      We received a request to reset your password. Use the 6-digit verification code below to complete your password update:
                    </p>
                    
                    <div style="text-align: center; margin: 28px 0;">
                      <div style="display: inline-block; background-color: #EBF5EA; border: 2px dashed #84CC16; border-radius: 12px; padding: 14px 28px;">
                        <span style="font-family: monospace, Courier; font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #182E11;">${otp}</span>
                      </div>
                      <div style="margin-top: 10px; font-size: 13px; color: #64748b;">Valid for 10 minutes</div>
                    </div>

                    <p style="font-size: 13px; line-height: 1.5; color: #94a3b8; margin: 0; border-top: 1px solid #e2e8f0; padding-top: 20px;">
                      If you did not request this verification code, please ignore this email. Your password will remain unchanged.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #f8fafc; padding: 16px 24px; text-align: center; border-top: 1px solid #e2e8f0;">
                    <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                      &copy; ${new Date().getFullYear()} ATS Resume. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  });

  res.status(200).json({
    message: "6-digit OTP code sent to your email!",
    email: user.email,
    otp: emailResult?.simulated ? otp : undefined,
  });
});

export const resetPasswordOtp = asyncHandler(async (req, res) => {
  const { email, otp, password } = req.body;

  if (!email || !otp || !password) {
    return res.status(400).json({ message: "Email, 6-digit OTP, and new password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const hashedOtp = crypto.createHash("sha256").update(otp.toString().trim()).digest("hex");

  const user = await User.findOne({
    email: email.toLowerCase().trim(),
    resetPasswordToken: hashedOtp,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired OTP code. Please check or request a new code." });
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  res.status(200).json({ message: "Password updated successfully! You can now sign in." });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const tokenParam = req.params.token || req.body.token || req.body.otp;
  if (!tokenParam) {
    return res.status(400).json({ message: "Reset token or OTP is required" });
  }

  const hashedToken = crypto
    .createHash("sha256")
    .update(tokenParam.toString().trim())
    .digest("hex");

  const user = await User.findOne({
    $or: [{ resetPasswordToken: hashedToken }, { resetPasswordToken: tokenParam }],
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Reset token or OTP is invalid or has expired" });
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  res.status(200).json({ message: "Password reset successful! You can now log in." });
});
