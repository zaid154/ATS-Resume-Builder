import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Send, Mail, ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import api, { apiError } from "../api/client.js";
import Logo from "../components/Logo.jsx";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetData, setResetData] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { email });
      toast.success(res.data.message || "Password reset link created!");
      setResetData(res.data);
    } catch (err) {
      toast.error(apiError(err, "Failed to send reset link"));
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
          Forgot Password?
        </h1>
        <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: "0.9rem", textAlign: "center", lineHeight: 1.5 }}>
          Enter your registered email address and we'll generate a secure link to reset your password.
        </p>

        {resetData ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
            <div
              style={{
                background: "#EBF5EA",
                border: "1px solid #D2E7C8",
                borderRadius: "16px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <CheckCircle2 size={32} color="#2D5016" />
              <div style={{ fontWeight: 700, color: "#182E11", fontSize: "0.98rem" }}>
                Reset Request Successful!
              </div>
              <p style={{ fontSize: "0.85rem", color: "#2D5016", margin: 0, lineHeight: 1.5 }}>
                A password reset email has been dispatched. You can also proceed directly to reset your password now:
              </p>
            </div>

            {resetData.token && (
              <button
                type="button"
                className="btn-area-cta"
                onClick={() => navigate(`/reset-password/${resetData.token}`)}
                style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: "0.9rem" }}
              >
                Reset Password Now <ArrowRight size={15} />
              </button>
            )}

            <button
              type="button"
              onClick={() => { setResetData(null); setEmail(""); }}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "0.84rem",
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              Try another email
            </button>
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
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
              <Send size={15} /> {loading ? "Sending Link…" : "Send Reset Link"}
            </button>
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
