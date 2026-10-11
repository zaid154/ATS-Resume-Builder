import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, LayoutDashboard, Target, ShieldCheck, ArrowUpRight } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useState, useEffect, useRef } from "react";
import Logo from "./Logo.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userEmail = (user?.email || "").toLowerCase();
  const isAdmin =
    user?.role === "admin" ||
    userEmail.includes("admin") ||
    userEmail === "zaidm1323@gmail.com" ||
    userEmail === "trendykart.app@gmail.com";

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const userInitials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "MZ";

  return (
    <header className="area-header-wrapper">
      <div className="area-header">
        <Link to={user ? "/dashboard" : "/"} style={{ textDecoration: "none", display: "inline-flex" }}>
          <Logo size="md" />
        </Link>

        {/* Center Floating Navigation */}
        <nav className="area-nav-pill">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`area-nav-link ${isActive("/dashboard") ? "active" : ""}`}
              >
                Dashboard
              </Link>
              <Link
                to="/analyze"
                className={`area-nav-link ${isActive("/analyze") ? "active" : ""}`}
              >
                ATS Analyzer
              </Link>
              <a href="/#templates" className="area-nav-link">
                Templates
              </a>
              <a href="/#how-to" className="area-nav-link">
                Guide
              </a>
            </>
          ) : (
            <>
              <a href="/#benefits" className="area-nav-link">
                Features
              </a>
              <a href="/#templates" className="area-nav-link">
                Templates
              </a>
              <a href="/#scoring" className="area-nav-link">
                ATS Scoring
              </a>
              <a href="/#how-to" className="area-nav-link">
                How-to
              </a>
            </>
          )}
        </nav>

        {/* Right Action Area */}
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(6px, 2vw, 12px)" }}>
          {user ? (
            <div 
              className="nav-user-chip" 
              title={user.email}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span className="avatar-dot">
                {userInitials}
              </span>
              <span className="user-name">{user.name}</span>
              
              {dropdownOpen && (
                <div 
                  className="user-dropdown-menu"
                  style={{
                    position: "absolute",
                    top: "100%",
                    right: 0,
                    marginTop: "10px",
                    background: "#FFFFFF",
                    border: "1px solid var(--border-light)",
                    borderRadius: "14px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    minWidth: "210px",
                    zIndex: 100,
                    padding: "8px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  }}
                >
                  <div style={{ padding: "8px 12px", borderBottom: "1px solid var(--border-light)", marginBottom: "4px" }}>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--text-heading)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</div>
                  </div>
                  <Link
                    to="/dashboard"
                    className="nav-link"
                    style={{ padding: "8px 12px", width: "100%", fontSize: "0.85rem", borderRadius: "8px" }}
                    onClick={() => setDropdownOpen(false)}
                  >
                    <LayoutDashboard size={15} />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/analyze"
                    className="nav-link"
                    style={{ padding: "8px 12px", width: "100%", fontSize: "0.85rem", borderRadius: "8px" }}
                    onClick={() => setDropdownOpen(false)}
                  >
                    <Target size={15} />
                    <span>ATS Analyzer</span>
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="nav-link"
                      style={{ padding: "8px 12px", width: "100%", fontSize: "0.85rem", borderRadius: "8px" }}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <ShieldCheck size={15} />
                      <span>Admin Panel</span>
                    </Link>
                  )}
                  <button 
                    className="btn btn-ghost btn-sm" 
                    onClick={() => { handleLogout(); setDropdownOpen(false); }}
                    style={{ padding: "8px 12px", width: "100%", justifyContent: "flex-start", color: "var(--danger)", border: "none", fontSize: "0.85rem", borderRadius: "8px" }}
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "clamp(6px, 1.5vw, 10px)" }}>
              <Link
                to="/login"
                className="area-signin-btn"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--text-heading)",
                  padding: "6px 10px",
                  textDecoration: "none",
                  whiteSpace: "nowrap"
                }}
              >
                Sign In
              </Link>
              <Link to="/register" className="btn-area-cta area-create-btn">
                <span className="cta-full-label">Create Resume</span>
                <span className="cta-short-label">Create</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


