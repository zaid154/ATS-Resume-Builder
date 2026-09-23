import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="area-footer-wrapper">
      <div className="area-footer-inner">
        {/* Brand Column */}
        <div className="area-footer-brand">
          <Link to="/" style={{ textDecoration: "none", display: "inline-flex" }}>
            <Logo size="sm" />
          </Link>
          <p style={{ margin: "8px 0 0", fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "340px", lineHeight: 1.5 }}>
            Precision ATS Resume Builder & Smart Job Match Scorer. Built to beat automated applicant tracking screeners.
          </p>
        </div>

        {/* Navigation Links Grid */}
        <div className="area-footer-links-grid">
          <a href="/#benefits" className="footer-link">Features</a>
          <a href="/#templates" className="footer-link">Templates</a>
          <a href="/#scoring" className="footer-link">ATS Scoring</a>
          <a href="/#how-to" className="footer-link">Guide & How-to</a>
        </div>

        {/* Copyright & Credit */}
        <div className="area-footer-copy">
          <div style={{ fontSize: "0.85rem", color: "var(--text-body)" }}>
            © {currentYear} <strong style={{ color: "var(--text-heading)" }}>ATS Resume</strong>. All Rights Reserved.
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
            Designed & Built by <strong style={{ color: "var(--text-heading)" }}>Mohd Zaid</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}
