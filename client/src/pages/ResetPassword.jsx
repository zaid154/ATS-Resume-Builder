import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { KeyRound, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import api, { apiError } from "../api/client.js";
import Logo from "../components/Logo.jsx";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { token } = useParams();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await api.post(`/auth/reset-password/${token}`, {
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      toast.success("Password reset successfully! You can now log in.");
      navigate("/login", { replace: true });
    } catch (err) {
      toast.error(apiError(err, "Failed to reset password"));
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
          Set New Password
        </h1>
        <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: "0.9rem", textAlign: "center" }}>
          Please choose a strong password of at least 6 characters.
        </p>

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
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
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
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
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-area-cta"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: "0.92rem", marginTop: "4px" }}
          >
            <KeyRound size={16} /> {loading ? "Updating Password…" : "Update Password"}
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <Link
            to="/login"
            style={{
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Cancel & Return to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
