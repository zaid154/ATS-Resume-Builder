import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Lock, EyeOff, Database } from "lucide-react";

export default function Privacy() {
  return (
    <div className="container" style={{ maxWidth: 860, margin: "40px auto 80px", padding: "0 20px" }}>
      <div style={{ marginBottom: 28 }}>
        <Link
          to="/"
          className="btn btn-ghost btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text-muted)", padding: 0, marginBottom: 16 }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span className="chip" style={{ background: "rgba(59, 130, 246, 0.1)", color: "#2563eb", fontSize: "0.75rem", fontWeight: 700 }}>
            Security &amp; Data Protection
          </span>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Last updated: October 2026</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2.4rem", fontWeight: 700, margin: "0 0 10px", color: "var(--text-heading)" }}>
          Privacy Policy
        </h1>
        <p style={{ fontSize: "1.05rem", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
          Your career information is personal and confidential. Here is exactly how ATS Resume Builder protects and handles your data.
        </p>
      </div>

      <div className="card" style={{ padding: "36px 32px", display: "flex", flexDirection: "column", gap: 32 }}>
        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 12px" }}>
            1. Information We Collect
          </h2>
          <p style={{ color: "var(--text-body)", lineHeight: 1.7, margin: "0 0 12px", fontSize: "0.95rem" }}>
            We only collect information directly provided by you to enable the core resume builder features:
          </p>
          <ul style={{ color: "var(--text-muted)", lineHeight: 1.7, fontSize: "0.92rem", paddingLeft: 20, margin: 0 }}>
            <li><strong>Account Details:</strong> Your name, email address, and encrypted password hash.</li>
            <li><strong>Resume Content:</strong> Employment history, education, skills, and summary text created in the builder.</li>
            <li><strong>Job Description Queries:</strong> Text pasted into the ATS Analyzer to evaluate keyword alignment.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 12px" }}>
            2. How Your Data Is Protected
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ background: "var(--bg-subtle)", padding: "18px 20px", borderRadius: "10px", border: "1px solid var(--border-light)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.92rem", color: "var(--text-heading)", marginBottom: 6 }}>
                <Lock size={16} style={{ color: "var(--primary)" }} /> End-to-End Encryption
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: 0, lineHeight: 1.5 }}>
                Passwords are salted and hashed using bcrypt (10 rounds). All network traffic is encrypted via HTTPS / TLS.
              </p>
            </div>

            <div style={{ background: "var(--bg-subtle)", padding: "18px 20px", borderRadius: "10px", border: "1px solid var(--border-light)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.92rem", color: "var(--text-heading)", marginBottom: 6 }}>
                <EyeOff size={16} style={{ color: "#059669" }} /> Zero Third-Party Selling
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: 0, lineHeight: 1.5 }}>
                We do not sell, rent, or trade your personal resume data or contact details to recruiters, advertisers, or third parties.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 12px" }}>
            3. Local Storage &amp; Cookies
          </h2>
          <p style={{ color: "var(--text-body)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem" }}>
            We use browser <code>localStorage</code> strictly for maintaining your authenticated session token (<code>ats_token</code>) and draft caching. We do not use intrusive cross-site tracking cookies.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 12px" }}>
            4. Your Rights: Deletion &amp; Export
          </h2>
          <p style={{ color: "var(--text-body)", lineHeight: 1.7, margin: "0 0 12px", fontSize: "0.95rem" }}>
            You have full control over your stored data:
          </p>
          <ul style={{ color: "var(--text-muted)", lineHeight: 1.7, fontSize: "0.92rem", paddingLeft: 20, margin: 0 }}>
            <li><strong>Export Anytime:</strong> Export your complete resume as structured JSON or print-ready PDF at any time.</li>
            <li><strong>Permanent Deletion:</strong> You can delete any saved resume directly from your dashboard, which immediately removes it from our database.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 12px" }}>
            5. Contact Privacy Officer
          </h2>
          <p style={{ color: "var(--text-body)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem" }}>
            For privacy inquiries or data requests, contact our developer team at{" "}
            <a href="mailto:zaidm1323@gmail.com" style={{ color: "var(--primary)", fontWeight: 600 }}>
              zaidm1323@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
