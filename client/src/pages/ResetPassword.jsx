import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { KeyRound, Lock, Eye, EyeOff } from "lucide-react";
import api, { apiError } from "../api/client.js";
import AuthLayout from "../components/AuthLayout.jsx";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { token } = useParams();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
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
    <AuthLayout
      title="Set New Password"
      subtitle="Please choose a strong password of at least 6 characters."
      footer={
        <Link to="/login" style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500, textDecoration: "none" }}>
          Cancel & Return to Sign In
        </Link>
      }
    >
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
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
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
              autoFocus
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
          style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: "0.92rem", marginTop: 4 }}
        >
          <KeyRound size={16} /> {loading ? "Updating Password…" : "Update Password"}
        </button>
      </form>
    </AuthLayout>
  );
}
