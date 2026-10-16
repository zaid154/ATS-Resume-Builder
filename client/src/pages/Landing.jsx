import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Layout,
  Target,
  ArrowUpRight,
  Check,
  X,
  Leaf,
  FileText,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import ResumePreview, { TEMPLATES } from "../components/templates/index.jsx";
import { PRESETS } from "../lib/presets.js";

const SAMPLE_PREVIEW = PRESETS[0].data;

const FEATURES = [
  { icon: Sparkles, title: "Live ATS Scoring", desc: "Get instant 0–100 evaluations based on keyword density, action verbs, and completeness as you type." },
  { icon: ShieldCheck, title: "Parser-Friendly Layouts", desc: "Single and 2-column designs built without tables or text boxes that confuse Taleo and Workday screeners." },
  { icon: Layout, title: "16 Tailored Templates", desc: "Clean typography-driven templates for software engineers, product managers, leaders, and creatives." },
  { icon: Target, title: "Job Description Matcher", desc: "Paste any target job description to pinpoint matched skills, missing terms, and specific phrasing fixes." },
];

const BIG_PICTURE_ITEMS = [
  { num: "01", title: "Spot Keyword Gaps", desc: "No more guessing which skills matter for the job." },
  { num: "02", title: "Beat Parser Errors", desc: "100% clean layouts with zero multi-column bugs." },
  { num: "03", title: "Make Presentations Pop", desc: "16 professional templates keep hiring managers engaged." },
  { num: "04", title: "Your Live ATS Snapshot", desc: "Get an instant 0–100% score before submitting your application." },
];

const COMPARISON_DATA = [
  {
    title: "ATS Resume",
    highlight: true,
    items: [
      { text: "100% ATS parser compliance", ok: true },
      { text: "Live JD keyword analysis", ok: true },
      { text: "16 professional templates", ok: true },
      { text: "Vectorized clean PDF export", ok: true },
      { text: "Full UTF-8 support", ok: true },
    ],
  },
  {
    title: "WebSurge",
    highlight: false,
    items: [
      { text: "Basic templates", ok: true },
      { text: "Basic AI recommendations", ok: true },
      { text: "Restricts customization", ok: false },
      { text: "Monthly subscription lock-in", ok: false },
      { text: "Potential display errors", ok: false },
    ],
  },
  {
    title: "HyperView",
    highlight: false,
    items: [
      { text: "Broken multi-column parsing", ok: false },
      { text: "No AI assistance", ok: false },
      { text: "Steep learning curve", ok: false },
      { text: "Layout shifts on export", ok: false },
      { text: "Partial UTF-8 support", ok: false },
    ],
  },
];

const STEPS = [
  { num: "01", title: "Pick a Layout", desc: "Choose from 16 ATS-tested templates built for engineering, management, design, and business." },
  { num: "02", title: "Match Your Target Job", desc: "Paste any job description to see matching keywords, missing skills, and live ATS score." },
  { num: "03", title: "Grow Your Career", desc: "Download print-ready, vectorized A4 PDF resumes and land your dream job interviews." },
];

const CATEGORIES = ["All", "Popular", "Clean", "2-Column", "Engineering", "Editorial", "Leadership", "Creative"];

export default function Landing() {
  const { user } = useAuth();
  const ctaTo = user ? "/dashboard" : "/register";
  const [templateCategory, setTemplateCategory] = useState("All");

  const filteredTemplates = TEMPLATES.filter((t) => {
    if (templateCategory === "All") return true;
    const cat = templateCategory.toLowerCase();
    return (t.badge || "").toLowerCase().includes(cat) || (t.name || "").toLowerCase().includes(cat);
  });

  return (
    <main style={{ minHeight: "100vh", paddingBottom: "40px" }}>
      {/* 1. HERO SECTION */}
      <section id="benefits" className="area-hero">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="area-eyebrow">
            <Leaf size={13} color="#2D5016" /> Purpose-Built Career Platform
          </span>
          <h1>Build resumes that pass ATS screeners and get interviews.</h1>
          <p className="lead">
            Clean typography, live ATS scoring diagnostics, and 16 parseable templates. Export vectorized PDFs that applicant tracking systems can actually read — 100% free.
          </p>
        </motion.div>

        {/* 4-Column Feature Row */}
        <div className="area-features-row">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="area-feature-col">
                <Icon size={20} className="area-feat-icon" />
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. LIVE ATS SCREENER SHOWCASE */}
      <section style={{ margin: "0 auto 80px", maxWidth: "1200px", padding: "0 24px" }}>
        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid var(--border-light)",
            borderRadius: "20px",
            boxShadow: "0 20px 48px -8px rgba(0,0,0,0.08), 0 4px 16px -2px rgba(0,0,0,0.04)",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          }}
        >
          {/* Left: Document Canvas Snapshot */}
          <div style={{ padding: "36px 32px", borderRight: "1px solid var(--border-light)", background: "#FAFAFA" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>
                A4 Document Preview
              </span>
              <span className="pv-page-badge" style={{ gap: 4 }}>
                <FileText size={12} /> 1 Page Standard
              </span>
            </div>

            <div style={{ background: "#FFFFFF", padding: "24px", borderRadius: "10px", border: "1px solid var(--border-light)", boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
              <div style={{ borderBottom: "2px solid #18181B", paddingBottom: "12px", marginBottom: "14px" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  Alex Rivera
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 600 }}>
                  Senior Full-Stack Engineer · San Francisco, CA
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                  alex.rivera@example.com · github.com/alexrivera
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-heading)", marginBottom: 4 }}>
                  Experience
                </div>
                <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-body)" }}>
                  Senior Developer · TechScale Innovations (2022 – Present)
                </div>
                <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", lineHeight: 1.5, marginTop: 4 }}>
                  • Built microservices handling 2M+ daily API requests with Node.js, Express, and Redis caching.
                  <br />
                  • Cut application latency by 45% and established automated CI/CD pipelines via GitHub Actions.
                </div>
              </div>

              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-heading)", marginBottom: 4 }}>
                  Skills
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {["React", "Node.js", "TypeScript", "Express", "MongoDB", "Redis", "Docker", "CI/CD"].map((s) => (
                    <span key={s} style={{ fontSize: "0.7rem", background: "var(--bg-subtle)", padding: "2px 7px", borderRadius: "4px", color: "var(--text-body)", fontWeight: 500 }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live ATS Diagnostics Card */}
          <div style={{ padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span className="chip" style={{ background: "rgba(16, 185, 129, 0.1)", color: "#059669", fontSize: "0.75rem", fontWeight: 700, width: "fit-content", marginBottom: 12 }}>
              Live Screener Diagnostics
            </span>

            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: "3.2rem", fontWeight: 800, color: "#059669", lineHeight: 1, fontFamily: "var(--font-sans)" }}>
                94
              </span>
              <span style={{ fontSize: "1.2rem", color: "var(--text-muted)", fontWeight: 600 }}>/ 100</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#059669", background: "#ECFDF5", padding: "4px 10px", borderRadius: "9999px" }}>
                High ATS Match
              </span>
            </div>

            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6, margin: "0 0 20px" }}>
              Heuristic validation verifies parser readability, decisive action verbs, and quantified accomplishments before submission.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { title: "14 Target Keywords:", desc: "100% matched with job description" },
                { title: "Quantified Metrics:", desc: "Latency -45%, 2M+ requests detected" },
                { title: "Action Verbs:", desc: "Strong starters (Built, Cut, Established)" },
                { title: "Zero Format Friction:", desc: "Clean single-page A4 structure" },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.86rem", color: "var(--text-body)" }}>
                  <Check size={16} color="#059669" />
                  <span><strong>{m.title}</strong> {m.desc}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--border-light)" }}>
              <Link to={ctaTo} className="btn btn-primary btn-sm" style={{ padding: "10px 20px", display: "inline-flex", alignItems: "center", gap: 8 }}>
                Build Your ATS Resume Now <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED TEMPLATES SHOWCASE SECTION (#templates) */}
      <section id="templates" style={{ maxWidth: "1240px", margin: "0 auto 120px", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="area-eyebrow">
            <Layout size={13} color="#2D5016" /> 16 Precision Layouts
          </span>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, margin: "0 0 12px", color: "var(--text-heading)" }}>
            ATS-Optimized Resume Templates
          </h2>
          <p style={{ margin: "0 auto", maxWidth: "600px", color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.6 }}>
            Engineered to pass Workday, Taleo, Greenhouse, and Lever screeners with 100% parsing accuracy.
          </p>

          {/* Filter Pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap", marginTop: "24px" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setTemplateCategory(cat)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "9999px",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: templateCategory === cat ? "1px solid var(--primary)" : "1px solid var(--border-light)",
                  background: templateCategory === cat ? "var(--primary)" : "#FFFFFF",
                  color: templateCategory === cat ? "#FFFFFF" : "var(--text-body)",
                }}
              >
                {cat === "All" ? `All Templates (${TEMPLATES.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
          {filteredTemplates.map((t) => (
            <div
              key={t.id}
              style={{
                background: "#FFFFFF",
                border: "1px solid var(--border-light)",
                borderRadius: "20px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
              }}
            >
              <div
                style={{
                  height: "220px",
                  background: "var(--bg-subtle)",
                  overflow: "hidden",
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingTop: "12px",
                  borderBottom: "1px solid var(--border-light)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    zIndex: 10,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    background: "#FFFFFF",
                    color: "var(--primary)",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  {t.badge || "ATS Ready"}
                </span>

                <div
                  style={{
                    width: 780,
                    height: 1040,
                    transform: "scale(0.24)",
                    transformOrigin: "top center",
                    background: "#ffffff",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                    borderRadius: 4,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  <ResumePreview data={{ ...SAMPLE_PREVIEW, template: t.id }} showPageBreak={false} />
                </div>
              </div>

              <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", fontWeight: 600, color: "var(--text-heading)", margin: 0 }}>
                  {t.name}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: "0 0 12px", lineHeight: 1.4, flex: 1 }}>
                  {t.desc}
                </p>
                <Link to={ctaTo} className="btn-area-cta" style={{ width: "100%", justifyContent: "center", padding: "9px 14px", fontSize: "0.82rem" }}>
                  Use This Template <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SPLIT SECTION */}
      <section id="big-picture" className="area-split-section">
        <div className="area-split-left">
          <h2>See the Big Picture</h2>
          <p className="sub">ATS Resume turns your experience into clear, high-scoring resumes that recruiters and screeners love.</p>
          <div className="area-numbered-list">
            {BIG_PICTURE_ITEMS.map((item) => (
              <div key={item.num} className="area-num-item">
                <span className="num" style={{ color: "#3E6528" }}>{item.num}</span>
                <div><strong>{item.title}:</strong> {item.desc}</div>
              </div>
            ))}
          </div>
          <Link to={ctaTo} className="btn-area-discover">Discover More</Link>
        </div>
        <div className="area-beige-card">
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85" alt="Minimal architectural podium" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px" }} />
        </div>
      </section>

      {/* 5. CAREER GROWTH BANNER */}
      <section style={{ maxWidth: "1200px", margin: "0 auto clamp(40px, 8vw, 100px)", padding: "0 20px" }}>
        <div className="area-career-banner" style={{ position: "relative" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.15)", padding: "5px 14px", borderRadius: "9999px", fontSize: "0.78rem", fontWeight: 600, marginBottom: "18px", backdropFilter: "blur(8px)" }}>
              <Leaf size={14} color="#A3E635" /> CAREER ACCELERATION & LIVE ATS SCORING
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "2.2rem", fontWeight: 400, lineHeight: 1.2, margin: "0 0 16px", color: "#FFFFFF" }}>
              Turn every application into a 90%+ green signal.
            </h3>
            <p style={{ margin: "0 0 24px", color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Over 75% of resumes get filtered out by automated screeners before reaching a human recruiter. ATS Resume diagnoses keyword gaps, fixes hidden layout flaws, and helps you land 3x more interview callbacks.
            </p>
            <div style={{ display: "flex", gap: "24px", marginBottom: "28px", flexWrap: "wrap" }}>
              {[
                { val: "94%", lbl: "Avg Match Boost" },
                { val: "3x", lbl: "More Interviews" },
                { val: "100%", lbl: "Parser Friendly" },
              ].map((m, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.1)", padding: "10px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#A3E635" }}>{m.val}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.8)" }}>{m.lbl}</div>
                </div>
              ))}
            </div>
            <Link to={ctaTo} style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFFFFF", color: "#1E3314", fontWeight: 600, fontSize: "0.88rem", padding: "12px 26px", borderRadius: "9999px", textDecoration: "none" }}>
              Create Your High-Score Resume <ArrowUpRight size={15} />
            </Link>
          </div>
          <div style={{ height: "340px", borderRadius: "20px", overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85" alt="Focused modern workplace" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* 6. SPECS / COMPARISON TABLE SECTION */}
      <section id="scoring" className="area-table-section">
        <span className="area-eyebrow">Specs</span>
        <h2>Why Choose ATS Resume?</h2>
        <p className="sub">You need a resume that actually gets interviews. That's why we developed ATS Resume with machine-level scoring.</p>
        <Link to={ctaTo} className="btn-area-discover">Discover More</Link>
        <div className="area-comparison-grid">
          {COMPARISON_DATA.map((col, idx) => (
            <div key={idx} className={`area-comp-col ${col.highlight ? "highlight" : ""}`}>
              <div className="area-comp-title">{col.title}</div>
              <div className="area-comp-list">
                {col.items.map((it, i) => (
                  <div key={i} className={`area-comp-item ${it.ok ? "positive" : "negative"}`}>
                    {it.ok ? <Check size={16} color={col.highlight ? "#2B3A24" : "#5A6654"} /> : <X size={16} color="#9E2A2B" />}
                    <span>{it.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIAL SPLIT */}
      <section className="area-testimonial-split">
        <div className="area-zen-img-box">
          <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85" alt="Zen balancing stone spheres" className="area-zen-img" />
        </div>
        <div>
          <div className="area-quote-text">
            “I was skeptical, but ATS Resume completely transformed my job search. The keyword match diagnostics are so clear, and after optimizing my bullet points I landed 4 interview calls in one week.”
          </div>
          <div className="area-quote-author">Mohd Zaid</div>
          <div className="area-quote-role">Full-Stack Engineer & Creator</div>
        </div>
      </section>

      {/* 8. STEP FLOW GRID ("Map Your Success") */}
      <section id="how-to" className="area-steps-section">
        <div className="area-steps-header">
          <h2>Map Your Success</h2>
          <Link to={ctaTo} className="btn-area-discover">Discover More</Link>
        </div>
        <div className="area-steps-grid">
          {STEPS.map((s) => (
            <div key={s.num} className="area-step-card">
              <div className="step-num" style={{ color: "#3E6528" }}>{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. COASTAL CURVED BANNER + CONNECT */}
      <section id="contact" className="area-panoramic-box" style={{ marginBottom: "40px" }}>
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85" alt="Coastal mountain road" className="area-panoramic-img" />
      </section>

      <section className="area-connect-section">
        <h2>Connect with us</h2>
        <p>Create your resume in minutes and test it against real job descriptions to turn your experience into an advantage.</p>
        <Link to={ctaTo} className="btn-area-cta" style={{ padding: "14px 36px", fontSize: "0.95rem" }}>
          Create Resume Now <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
