import { Link } from "react-router-dom";
import { Sparkles, Check } from "lucide-react";
import Logo from "./Logo.jsx";

export default function AuthLayout({
  split = false,
  title,
  subtitle,
  children,
  footer,
  showcase,
}) {
  const formContent = (
    <>
      <div style={{ marginBottom: "20px", display: split ? "block" : "flex", justifyContent: split ? "flex-start" : "center" }}>
        <Logo size="md" />
      </div>

      <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.95rem", fontWeight: 400, color: "var(--text-heading)", margin: "0 0 6px", textAlign: split ? "left" : "center" }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ margin: "0 0 24px", color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: 1.5, textAlign: split ? "left" : "center" }}>
          {subtitle}
        </p>
      )}

      {children}

      {footer && <div style={{ marginTop: "24px", textAlign: "center" }}>{footer}</div>}
    </>
  );

  return (
    <div className="auth-wrap">
      {split ? (
        <div className="auth-split-wrapper">
          <div className="auth-form-side">{formContent}</div>

          {/* Right Showcase Side */}
          <div className="auth-showcase-side">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(255,255,255,0.15)",
                  padding: "4px 12px",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  marginBottom: "20px",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Sparkles size={13} color="#A3E635" /> {showcase?.badge || "ATS RESUME SUITE"}
              </div>

              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.85rem", fontWeight: 400, lineHeight: 1.3, margin: "0 0 14px", color: "#FFFFFF" }}>
                {showcase?.title || "Turn every job application into a 90%+ green signal."}
              </h2>

              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem", lineHeight: 1.6, margin: "0 0 24px" }}>
                {showcase?.desc || "Build ATS-friendly resumes, diagnose keyword gaps with live scoring heuristics, and export pixel-perfect PDFs in seconds."}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {(showcase?.points || [
                  "16+ ATS-tested recruiter-approved layouts",
                  "Instant Job Description match analysis",
                  "100% Vectorized selectable PDF export",
                ]).map((pt, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.85rem" }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#A3E635", display: "grid", placeItems: "center", color: "#182E11", flexShrink: 0 }}>
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: "32px", padding: "14px 18px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div style={{ fontSize: "0.82rem", fontStyle: "italic", color: "rgba(255,255,255,0.9)", lineHeight: 1.5 }}>
                {showcase?.quote || "“ATS Resume helped me fix my bullet points and spot missing keywords. Got 4 interview calls in one week.”"}
              </div>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#A3E635", marginTop: "6px" }}>
                {showcase?.author || "Mohd Zaid · Full-Stack Developer"}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="auth-card-single">{formContent}</div>
      )}
    </div>
  );
}
