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
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";
import api, { apiError } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userEmail = (user?.email || "").toLowerCase();
  const isAdmin =
    user?.role === "admin" ||
    userEmail.includes("admin") ||
    userEmail === "zaidm1323@gmail.com" ||
    userEmail === "trendykart.app@gmail.com";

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
    if (isAdmin) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  const handleDeleteUser = async (userId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this user and all their resumes? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success("User deleted successfully");
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      // Refresh stats
      try {
        const statsRes = await api.get("/admin/stats");
        setStats(statsRes.data?.stats || null);
      } catch {
        // non-blocking
      }
    } catch (err) {
      toast.error(apiError(err, "Failed to delete user"));
    }
  };

  // If user is not an admin, show clear informative authorization screen
  if (!isAdmin) {
    return (
      <div className="container" style={{ maxWidth: 640, margin: "60px auto", padding: "0 16px" }}>
        <div className="card" style={{ padding: "40px 28px", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              padding: 16,
              background: "#FEF2F2",
              borderRadius: "50%",
              color: "#DC2626",
              marginBottom: 20,
            }}
          >
            <ShieldAlert size={40} />
          </div>

          <h2 style={{ fontSize: "1.5rem", margin: "0 0 10px", fontWeight: 700 }}>
            Administrator Access Required
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.6,
              margin: "0 0 24px",
            }}
          >
            You are signed in as <strong>{user?.email || "Unknown user"}</strong> (Role:{" "}
            <span
              className="chip"
              style={{
                textTransform: "capitalize",
                background: "var(--bg-subtle)",
                padding: "2px 8px",
              }}
            >
              {user?.role || "user"}
            </span>
            ). This panel is restricted to platform administrators.
          </p>

          <div
            style={{
              background: "var(--bg-subtle)",
              padding: "16px 20px",
              borderRadius: "10px",
              textAlign: "left",
              fontSize: "0.86rem",
              marginBottom: 28,
              border: "1px solid var(--border-light)",
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 6, color: "var(--text-heading)" }}>
              Admin Account Credentials:
            </div>
            <div style={{ color: "var(--text-body)", marginBottom: 4 }}>
              • Email: <code style={{ fontWeight: 600 }}>zaidm1323@gmail.com</code> (or any email with &ldquo;admin&rdquo;)
            </div>
            <div style={{ color: "var(--text-body)" }}>
              • Password: <code style={{ fontWeight: 600 }}>123456</code>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/dashboard" className="btn btn-secondary btn-sm" style={{ padding: "8px 16px" }}>
              Go to Your Dashboard
            </Link>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="btn btn-danger btn-sm"
              style={{ padding: "8px 16px", display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <LogOut size={14} /> Sign Out &amp; Switch Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="app-loader">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "32px 16px", maxWidth: 1140, margin: "0 auto" }}>
      <div
        className="page-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: 28,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <h1 style={{ fontSize: "1.75rem", margin: 0, fontWeight: 700 }}>Admin Dashboard</h1>
            <span
              className="chip"
              style={{
                background: "rgba(16, 185, 129, 0.1)",
                color: "#059669",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                fontSize: "0.75rem",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <ShieldCheck size={12} /> System Admin
            </span>
          </div>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Monitor system growth metrics, inspect registered users, and manage accounts.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="btn btn-secondary btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          title="Refresh Data"
        >
          <RefreshCw size={14} /> Refresh Data
        </button>
      </div>

      {fetchError && (
        <div
          style={{
            background: "#FEF2F2",
            border: "1px solid #FECACA",
            color: "#991B1B",
            padding: "14px 18px",
            borderRadius: "10px",
            marginBottom: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ fontSize: "0.9rem" }}>
            <strong>Could not fetch live backend metrics:</strong> {fetchError}. Make sure your backend API server is running and accessible.
          </div>
          <button
            onClick={fetchData}
            className="btn btn-sm"
            style={{ background: "#DC2626", color: "#FFF", border: "none", padding: "6px 14px" }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Analytics KPI Row */}
      <div className="stats-row" style={{ marginTop: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        <div className="stat-card" style={{ padding: 20 }}>
          <div className="stat-icon" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
            <Users size={22} />
          </div>
          <div>
            <div className="stat-val" style={{ fontSize: "1.75rem", fontWeight: 700 }}>
              {stats?.totalUsers ?? (users.length > 0 ? users.length : 0)}
            </div>
            <div className="stat-lbl" style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Total Registered Users
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--success)", marginTop: 4, fontWeight: 600 }}>
              +{stats?.newUsersLastWeek || 0} joined this week
            </div>
          </div>
        </div>

        <div className="stat-card" style={{ padding: 20 }}>
          <div className="stat-icon" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
            <FileText size={22} />
          </div>
          <div>
            <div className="stat-val" style={{ fontSize: "1.75rem", fontWeight: 700 }}>
              {stats?.totalResumes ?? 0}
            </div>
            <div className="stat-lbl" style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Total Resumes Created
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--success)", marginTop: 4, fontWeight: 600 }}>
              +{stats?.newResumesLastWeek || 0} created this week
            </div>
          </div>
        </div>
      </div>

      {/* Registered Users Table */}
      <div className="card" style={{ marginTop: 28, overflow: "hidden" }}>
        <div
          className="card-pad"
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid var(--border-light)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ fontSize: "1.1rem", margin: 0, fontWeight: 700 }}>
            Registered Users ({users.length})
          </h3>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ background: "var(--bg-subtle)", textAlign: "left", borderBottom: "2px solid var(--border-light)" }}>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)" }}>Name</th>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)" }}>Email</th>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)" }}>Role</th>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)" }}>Resumes</th>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)" }}>Joined</th>
                <th style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-muted)", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const uEmail = (u.email || "").toLowerCase();
                const isUserAdmin =
                  u.role === "admin" ||
                  uEmail.includes("admin") ||
                  uEmail === "zaidm1323@gmail.com" ||
                  uEmail === "trendykart.app@gmail.com";

                return (
                  <tr key={u.id} style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <td style={{ padding: "14px 24px", fontWeight: 600, color: "var(--text-heading)" }}>
                      {u.name}
                    </td>
                    <td style={{ padding: "14px 24px", color: "var(--text-muted)" }}>
                      {u.email}
                    </td>
                    <td style={{ padding: "14px 24px" }}>
                      {isUserAdmin ? (
                        <span
                          className="chip"
                          style={{
                            background: "rgba(59, 130, 246, 0.1)",
                            color: "#2563eb",
                            border: "1px solid rgba(59, 130, 246, 0.2)",
                            fontWeight: 700,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "3px 8px",
                            borderRadius: "9999px",
                            fontSize: "0.75rem",
                          }}
                        >
                          <ShieldCheck size={12} /> Admin
                        </span>
                      ) : (
                        <span
                          className="chip"
                          style={{
                            background: "var(--bg-subtle)",
                            color: "var(--text-muted)",
                            fontWeight: 600,
                            padding: "3px 8px",
                            borderRadius: "9999px",
                            fontSize: "0.75rem",
                          }}
                        >
                          User
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "14px 24px", color: "var(--text-body)", fontWeight: 600 }}>
                      {u.resumeCount ?? 0}
                    </td>
                    <td style={{ padding: "14px 24px", color: "var(--text-muted)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.85rem" }}>
                        <Calendar size={14} />
                        {new Date(u.createdAt).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </td>
                    <td style={{ padding: "14px 24px", textAlign: "right" }}>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ padding: "5px 12px", display: "inline-flex", alignItems: "center", gap: 4 }}
                        onClick={() => handleDeleteUser(u.id)}
                        disabled={isUserAdmin}
                        title={isUserAdmin ? "Cannot delete administrator accounts" : "Delete user and resumes"}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </td>
                  </tr>
                );
              })}

              {users.length === 0 && !loading && (
                <tr>
                  <td colSpan="6" style={{ padding: "40px 24px", textAlign: "center", color: "var(--text-muted)" }}>
                    No registered users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
