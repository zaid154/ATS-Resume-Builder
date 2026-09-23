import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Send, Mail, ArrowLeft, KeyRound, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import api, { apiError } from "../api/client.js";
import Logo from "../components/Logo.jsx";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: OTP + New Password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Step 1: Request OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      return toast.error("Please enter your email address");
    }
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email: email.trim() });
      toast.success(res.data.message || "6-digit OTP sent to your email!");
      setOtp(""); // Keep input empty so user enters code manually
      setStep(2);
    } catch (err) {
      toast.error(apiError(err, "Failed to send OTP code"));
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP & Reset Password
  const handleResetWithOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim() || otp.trim().length < 6) {
      return toast.error("Please enter the 6-digit OTP code");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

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
    <div className="auth-wrap">
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#FFFFFF",
          borderRadius: "24px",
          border: "1px solid var(--border-light)",
          boxShadow: "0 12px 48px rgba(0, 0, 0, 0.05)",
          padding: "clamp(28px, 4vw, 44px) clamp(20px, 4vw, 36px)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <Logo size="md" />
        </div>

        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.9rem", fontWeight: 400, color: "var(--text-heading)", margin: "0 0 6px", textAlign: "center" }}>
          {step === 1 ? "Forgot Password?" : "Enter OTP & New Password"}
        </h1>
        <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: "0.9rem", textAlign: "center", lineHeight: 1.5 }}>
          {step === 1
            ? "Enter your registered email address to receive a 6-digit OTP verification code."
            : `We sent a 6-digit OTP code to ${email}. Enter it below to set your new password.`}
        </p>

        {step === 1 ? (
          /* STEP 1: Enter Email Form */
          <form onSubmit={handleSendOtp} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: "6px" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={17} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  className="input"
                  style={{ paddingLeft: "42px", borderRadius: "12px", background: "var(--bg-subtle)", border: "1px solid var(--border-light)" }}
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-area-cta"
              disabled={loading}
              style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: "0.92rem", marginTop: "4px" }}
            >
              <Send size={15} /> {loading ? "Sending OTP Code…" : "Send Verification OTP"}
            </button>
          </form>
        ) : (
          /* STEP 2: Enter OTP + New Password Form */
          <form onSubmit={handleResetWithOtp} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F4F8F2", padding: "8px 14px", borderRadius: "10px", border: "1px solid #D2E7C8" }}>
              <span style={{ fontSize: "0.82rem", color: "#182E11", fontWeight: 600 }}>{email}</span>
              <button
                type="button"
                onClick={() => setStep(1)}
                style={{ background: "none", border: "none", color: "var(--primary)", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer" }}
              >
                Change
              </button>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: "6px" }}>
                6-Digit OTP Code
              </label>
              <div style={{ position: "relative" }}>
                <ShieldCheck size={17} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  name="ats_otp_code"
                  autoComplete="off"
                  className="input"
                  style={{
                    paddingLeft: "42px",
                    borderRadius: "12px",
                    background: "var(--bg-subtle)",
                    border: "1px solid var(--border-light)",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    letterSpacing: "6px",
                  }}
                  type="text"
                  maxLength={6}
                  autoFocus
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••••"
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: "6px" }}>
                New Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={17} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  className="input"
                  style={{ paddingLeft: "42px", paddingRight: "42px", borderRadius: "12px", background: "var(--bg-subtle)", border: "1px solid var(--border-light)" }}
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: "6px" }}>
                Confirm New Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={17} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  className="input"
                  style={{ paddingLeft: "42px", paddingRight: "42px", borderRadius: "12px", background: "var(--bg-subtle)", border: "1px solid var(--border-light)" }}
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
              style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: "0.92rem", marginTop: "4px" }}
            >
              <KeyRound size={16} /> {loading ? "Updating Password…" : "Verify OTP & Update Password"}
            </button>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "4px" }}>
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={loading}
                style={{ background: "none", border: "none", color: "var(--primary)", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer" }}
              >
                Resend OTP Code
              </button>
            </div>
          </form>
        )}

        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <Link
            to="/login"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.85rem",
              color: "var(--text-heading)",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
