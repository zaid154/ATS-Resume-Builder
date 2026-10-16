import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { UserPlus, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiError } from "../api/client.js";
import AuthLayout from "../components/AuthLayout.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Account created successfully!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      toast.error(apiError(err, "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      split
      title="Create your account"
      subtitle="Free forever. Build, score, and export unlimited ATS-friendly resumes."
      showcase={{
        badge: "100% FREE CANDIDATE SUITE",
        title: "Join 50,000+ candidates landing higher-paying roles.",
        desc: "Get instant access to 16+ recruiter-approved resume templates, live ATS scoring, and automated keyword match diagnostics.",
        points: [
          "Unlimited Resumes & live version switching",
          "Beat Workday, Taleo, Greenhouse & Lever screeners",
          "No credit card required · Free forever",
        ],
        quote: "“ATS Resume helped me fix my bullet points and spot missing keywords. Got 4 interview calls in one week.”",
        author: "Mohd Zaid · Full-Stack Developer",
      }}
      footer={
        <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-muted)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>
            Sign in here
          </Link>
        </p>
      }
    >
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
            Full Name
          </label>
          <div className="auth-input-wrap">
            <User size={17} className="auth-icon-left" />
            <input
              className="input auth-input-styled"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Mohd Zaid"
            />
          </div>
        </div>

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
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
            Create Password
          </label>
          <div className="auth-input-wrap">
            <Lock size={17} className="auth-icon-left" />
            <input
              className="input auth-input-styled with-toggle"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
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
          <UserPlus size={16} /> {loading ? "Creating Account…" : "Create Free Account"}
        </button>
      </form>
    </AuthLayout>
  );
}
