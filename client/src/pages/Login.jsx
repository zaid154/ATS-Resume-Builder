import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { LogIn, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiError } from "../api/client.js";
import AuthLayout from "../components/AuthLayout.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      toast.error(apiError(err, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      split
      title="Welcome back"
      subtitle="Sign in to access your resumes, ATS analytics, and exports."
      footer={
        <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-muted)" }}>
          New to ATS Resume?{" "}
          <Link to="/register" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
            Email Address
          </label>
          <div className="auth-input-wrap">
            <Mail size={17} className="auth-icon-left" />
            <input
              className="input auth-input-styled"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
            />
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", margin: 0 }}>
              Password
            </label>
            <Link to="/forgot-password" style={{ fontSize: "0.82rem", color: "var(--primary)", fontWeight: 500, textDecoration: "none" }}>
              Forgot password?
            </Link>
          </div>
          <div className="auth-input-wrap">
            <Lock size={17} className="auth-icon-left" />
            <input
              className="input auth-input-styled with-toggle"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-icon-btn">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="btn-area-cta"
          disabled={loading}
          style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: "0.92rem", marginTop: 8 }}
        >
          <LogIn size={16} /> {loading ? "Signing in…" : "Sign In to Workspace"}
        </button>
      </form>
    </AuthLayout>
  );
}
