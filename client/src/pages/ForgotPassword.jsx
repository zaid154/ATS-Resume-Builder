import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Send, Mail, ArrowLeft, KeyRound, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import api, { apiError } from "../api/client.js";
import AuthLayout from "../components/AuthLayout.jsx";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Please enter your email address");
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email: email.trim() });
      toast.success(res.data.message || "6-digit OTP sent to your email!");
      setOtp("");
      setStep(2);
    } catch (err) {
      toast.error(apiError(err, "Failed to send OTP code"));
    } finally {
      setLoading(false);
    }
  };

  const handleResetWithOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim() || otp.trim().length < 6) return toast.error("Please enter the 6-digit OTP code");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    if (password !== confirmPassword) return toast.error("Passwords do not match");

    setLoading(true);
    try {
      const res = await api.post("/auth/reset-password-otp", {
        email: email.trim(),
        otp: otp.trim(),
        password,
      });
      toast.success(res.data.message || "Password updated successfully!");
      navigate("/login", { replace: true });
    } catch (err) {
      toast.error(apiError(err, "Invalid or expired OTP"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={step === 1 ? "Forgot Password?" : "Enter OTP & New Password"}
      subtitle={
        step === 1
          ? "Enter your registered email address to receive a 6-digit OTP verification code."
          : `We sent a 6-digit OTP code to ${email}. Enter it below to set your new password.`
      }
      footer={
        <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}
            >
              Change Email
            </button>
          )}
          <Link to="/login" style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500, textDecoration: "none" }}>
            Return to Sign In
          </Link>
        </div>
      }
    >
      {step === 1 ? (
        <form onSubmit={handleSendOtp} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
              Email Address
            </label>
            <div className="auth-input-wrap">
              <Mail size={17} className="auth-icon-left" />
              <input
                className="input auth-input-styled"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoFocus
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-area-cta"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: "0.92rem", marginTop: 4 }}
          >
            <Send size={16} /> {loading ? "Sending OTP Code…" : "Send OTP Verification Code"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleResetWithOtp} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
              6-Digit OTP Verification Code
            </label>
            <div className="auth-input-wrap">
              <KeyRound size={17} className="auth-icon-left" />
              <input
                className="input auth-input-styled"
                style={{ letterSpacing: "0.2em", fontWeight: 700, fontSize: "1.05rem" }}
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
              New Password
            </label>
            <div className="auth-input-wrap">
              <Lock size={17} className="auth-icon-left" />
              <input
                className="input auth-input-styled with-toggle"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-icon-btn">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
              Confirm New Password
            </label>
            <div className="auth-input-wrap">
              <Lock size={17} className="auth-icon-left" />
              <input
                className="input auth-input-styled"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-area-cta"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: "0.92rem", marginTop: 4 }}
          >
            <ShieldCheck size={16} /> {loading ? "Updating Password…" : "Verify OTP & Reset Password"}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
