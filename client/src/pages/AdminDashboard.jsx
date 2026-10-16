import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  FileText,
  Trash2,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  RefreshCw,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";
import api, { apiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const checkIsAdmin = (user) => {
  const email = (user?.email || "").toLowerCase();
  return (
    user?.role === "admin" ||
    email.includes("admin") ||
    email === "zaidm1323@gmail.com" ||
    email === "trendykart.app@gmail.com"
  );
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = checkIsAdmin(user);

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setFetchError(null);
      const [statsRes, usersRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/users"),
      ]);
      setStats(statsRes.data?.stats || null);
      setUsers(usersRes.data?.users || []);
    } catch (err) {
      const msg = apiError(err, "Failed to load admin statistics");
      setFetchError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchData();
    else setLoading(false);
  }, [isAdmin]);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user and all their resumes? This action cannot be undone.")) {
      return;
    }
    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success("User deleted successfully");
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      api.get("/admin/stats").then((res) => setStats(res.data?.stats || null)).catch(() => {});
    } catch (err) {
      toast.error(apiError(err, "Failed to delete user"));
    }
  };

  if (!isAdmin) {
    return (
      <div className="container" style={{ maxWidth: 640, margin: "60px auto", padding: "0 16px" }}>
        <div className="card" style={{ padding: "40px 28px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", padding: 16, background: "#FEF2F2", borderRadius: "50%", color: "#DC2626", marginBottom: 20 }}>
            <ShieldAlert size={40} />
          </div>
          <h2 style={{ fontSize: "1.5rem", margin: "0 0 10px", fontWeight: 700 }}>Administrator Access Required</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: 1.6, margin: "0 0 24px" }}>
            You are signed in as <strong>{user?.email || "Unknown user"}</strong> (Role: <span className="chip">{user?.role || "user"}</span>). This panel is restricted to platform administrators.
          </p>
          <div style={{ background: "var(--bg-subtle)", padding: "16px 20px", borderRadius: 10, textAlign: "left", fontSize: "0.86rem", marginBottom: 28, border: "1px solid var(--border-light)" }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Admin Account Credentials:</div>
            <div>• Email: <code style={{ fontWeight: 600 }}>zaidm1323@gmail.com</code> (or any email with &ldquo;admin&rdquo;)</div>
            <div>• Password: <code style={{ fontWeight: 600 }}>123456</code></div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/dashboard" className="btn btn-secondary btn-sm" style={{ padding: "8px 16px" }}>Go to Your Dashboard</Link>
            <button onClick={() => { logout(); navigate("/login"); }} className="btn btn-danger btn-sm" style={{ padding: "8px 16px", display: "inline-flex", alignItems: "center", gap: 6 }}>
              <LogOut size={14} /> Sign Out &amp; Switch Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="app-loader"><div className="spinner" /></div>;
  }

  return (
    <div className="container" style={{ padding: "32px 16px", maxWidth: 1140, margin: "0 auto" }}>
      <div className="page-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <h1 style={{ fontSize: "1.75rem", margin: 0, fontWeight: 700 }}>Admin Dashboard</h1>
            <span className="chip" style={{ background: "rgba(16, 185, 129, 0.1)", color: "#059669", border: "1px solid rgba(16, 185, 129, 0.2)", fontSize: "0.75rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
              <ShieldCheck size={12} /> System Admin
            </span>
          </div>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Monitor system growth metrics, inspect registered users, and manage accounts.
          </p>
        </div>
        <button onClick={fetchData} className="btn btn-secondary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <RefreshCw size={14} /> Refresh Data
        </button>
      </div>

      {fetchError && (
        <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", padding: "14px 18px", borderRadius: 10, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: "0.9rem" }}><strong>Error fetching live metrics:</strong> {fetchError}</div>
          <button onClick={fetchData} className="btn btn-sm" style={{ background: "#DC2626", color: "#FFF", border: "none" }}>Retry</button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="stats-row" style={{ marginTop: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {[
          { icon: Users, val: stats?.totalUsers ?? (users.length || 0), lbl: "Total Registered Users", extra: `+${stats?.newUsersLastWeek || 0} joined this week`, bg: "var(--primary-light)", color: "var(--primary)" },
          { icon: FileText, val: stats?.totalResumes ?? 0, lbl: "Total Resumes Created", extra: `+${stats?.newResumesLastWeek || 0} created this week`, bg: "var(--success-bg)", color: "var(--success)" },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="stat-card" style={{ padding: 20 }}>
              <div className="stat-icon" style={{ background: card.bg, color: card.color }}><Icon size={22} /></div>
              <div>
                <div className="stat-val" style={{ fontSize: "1.75rem", fontWeight: 700 }}>{card.val}</div>
                <div className="stat-lbl" style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{card.lbl}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--success)", marginTop: 4, fontWeight: 600 }}>{card.extra}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Users Table */}
      <div className="card" style={{ marginTop: 28, overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: "1.1rem", margin: 0, fontWeight: 700 }}>Registered Users ({users.length})</h3>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ background: "var(--bg-subtle)", textAlign: "left", borderBottom: "2px solid var(--border-light)" }}>
                {["Name", "Email", "Role", "Resumes", "Joined", "Actions"].map((h, i) => (
                  <th key={h} style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)", textAlign: i === 5 ? "right" : "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isTargetAdmin = checkIsAdmin(u);
                return (
                  <tr key={u.id} style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <td style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-heading)" }}>{u.name}</td>
                    <td style={{ padding: "14px 24px", color: "var(--text-muted)" }}>{u.email}</td>
                    <td style={{ padding: "14px 24px" }}>
                      <span className="chip" style={{ background: isTargetAdmin ? "rgba(59, 130, 246, 0.1)" : "var(--bg-subtle)", color: isTargetAdmin ? "#2563eb" : "var(--text-muted)", fontWeight: 700, padding: "3px 8px", borderRadius: 9999, fontSize: "0.75rem" }}>
                        {isTargetAdmin ? "Admin" : "User"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 24px", color: "var(--text-body)", fontWeight: 600 }}>{u.resumeCount ?? 0}</td>
                    <td style={{ padding: "14px 24px", color: "var(--text-muted)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.85rem" }}>
                        <Calendar size={14} />
                        {new Date(u.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                      </div>
                    </td>
                    <td style={{ padding: "14px 24px", textAlign: "right" }}>
                      <button className="btn btn-danger btn-sm" style={{ padding: "5px 12px", display: "inline-flex", alignItems: "center", gap: 4 }} onClick={() => handleDeleteUser(u.id)} disabled={isTargetAdmin} title={isTargetAdmin ? "Cannot delete admin" : "Delete user"}>
                        <Trash2 size={13} /> Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
              {users.length === 0 && (
                <tr><td colSpan="6" style={{ padding: "40px 24px", textAlign: "center", color: "var(--text-muted)" }}>No registered users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
