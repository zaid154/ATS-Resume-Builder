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
          <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
            Algorithmic ATS resume builder &amp; smart job match diagnostics. Engineered to pass Workday, Taleo, Greenhouse, and Lever screeners with 100% fidelity.
          </p>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#059669",
                background: "rgba(16, 185, 129, 0.1)",
                padding: "3px 8px",
                borderRadius: "9999px",
                border: "1px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              100% Free · No Watermarks
            </span>
          </div>
        </div>

        {/* Product Column */}
        <div>
          <div className="footer-col-title">Product</div>
          <div className="footer-col-links">
            <a href="/#templates" className="footer-link">16+ Templates</a>
            <a href="/#scoring" className="footer-link">ATS Scoring Engine</a>
            <Link to="/analyze" className="footer-link">Job Match Analyzer</Link>
            <Link to="/dashboard" className="footer-link">Resume Workspace</Link>
          </div>
        </div>

        {/* Resources Column */}
        <div>
          <div className="footer-col-title">Resources</div>
          <div className="footer-col-links">
            <a href="/#benefits" className="footer-link">System Features</a>
            <a href="/#how-to" className="footer-link">Guide &amp; How-to</a>
            <Link to="/contact" className="footer-link">Help &amp; FAQ</Link>
            <a
              href="https://github.com/zaid154/ATS-Resume-Builder"
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              GitHub Repository
            </a>
          </div>
        </div>

        {/* Legal & Trust Column */}
        <div>
          <div className="footer-col-title">Legal &amp; Trust</div>
          <div className="footer-col-links">
            <Link to="/terms" className="footer-link">Terms of Service</Link>
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            <Link to="/contact" className="footer-link">Contact Support</Link>
            <a href="mailto:zaidm1323@gmail.com" className="footer-link">
              Security Inquiries
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="area-footer-bottom">
        <div>
          © {currentYear} <strong style={{ color: "var(--text-heading)" }}>ATS Resume Builder</strong>. All rights reserved.
        </div>
        <div style={{ fontSize: "0.82rem" }}>
          Crafted by <strong style={{ color: "var(--text-heading)" }}>Mohd Zaid</strong>
        </div>
        <div className="footer-bottom-links">
          <Link to="/terms" className="footer-link" style={{ fontSize: "0.82rem" }}>Terms</Link>
          <span style={{ opacity: 0.4 }}>•</span>
          <Link to="/privacy" className="footer-link" style={{ fontSize: "0.82rem" }}>Privacy</Link>
          <span style={{ opacity: 0.4 }}>•</span>
          <Link to="/contact" className="footer-link" style={{ fontSize: "0.82rem" }}>Contact</Link>
        </div>
      </div>
    </footer>
  );
}
