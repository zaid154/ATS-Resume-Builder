import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Plus,
  FileText,
  Pencil,
  Target,
  Copy,
  Trash2,
  FileStack,
  Search,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import api, { apiError } from "../api/client.js";
import { computeLiveScore } from "../lib/liveScore.js";
import { useAuth } from "../context/AuthContext.jsx";
import { DEFAULT_RESUME } from "../lib/presets.js";
import TemplatePickerModal from "../components/TemplatePickerModal.jsx";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState("");
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");

  const load = async () => {
    try {
      const res = await api.get("/resumes");
      setResumes(res.data.resumes || []);
    } catch (err) {
      toast.error(apiError(err, "Could not load resumes"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createResume = async (initialData = DEFAULT_RESUME) => {
    setCreating(true);
    try {
      const res = await api.post("/resumes", initialData);
      toast.success("Resume created");
      navigate(`/builder/${res.data.resume._id}`);
    } catch (err) {
      toast.error(apiError(err, "Could not create resume"));
      setCreating(false);
    }
  };

  const duplicate = async (id) => {
    try {
      await api.post(`/resumes/${id}/duplicate`);
      toast.success("Resume duplicated");
      load();
    } catch (err) {
      toast.error(apiError(err));
    }
  };

  const remove = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/resumes/${id}`);
      setResumes((r) => r.filter((x) => x._id !== id));
      toast.success("Resume deleted");
    } catch (err) {
      toast.error(apiError(err));
    }
  };

  const stats = useMemo(() => {
    if (!resumes.length) return { count: 0, avgScore: null, maxScore: null };
    const scores = resumes.map((r) => r.lastScore ?? computeLiveScore(r).score);
    const sum = scores.reduce((acc, s) => acc + s, 0);
    return {
      count: resumes.length,
      avgScore: Math.round(sum / scores.length),
      maxScore: Math.max(...scores),
    };
  }, [resumes]);

  const filteredResumes = useMemo(() => {
    if (!search.trim()) return resumes;
    const q = search.toLowerCase();
    return resumes.filter(
      (r) =>
        r.title?.toLowerCase().includes(q) ||
        r.personal?.fullName?.toLowerCase().includes(q) ||
        r.personal?.jobTitle?.toLowerCase().includes(q) ||
        r.template?.toLowerCase().includes(q)
    );
  }, [resumes, search]);

  const kpis = [
    { icon: FileText, val: stats.count, lbl: "Active Resumes", color: "var(--primary)", bg: "var(--bg-subtle)" },
    { icon: ShieldCheck, val: stats.avgScore != null ? `${stats.avgScore}%` : "—", lbl: "Average ATS Score", color: "#2D5016", bg: "#EBF5EA" },
    { icon: Target, val: stats.maxScore != null ? `${stats.maxScore}%` : "—", lbl: "Highest Screener Score", color: "#B45309", bg: "#FEF7E6" },
  ];

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      {/* Header & KPI Row */}
      <div className="dash-header-section" style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <div>
            <span className="area-eyebrow" style={{ marginBottom: 10 }}>
              <Sparkles size={13} color="#2D5016" /> Candidate Workspace · {user?.name || "Mohd Zaid"}
            </span>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2.4rem", fontWeight: 400, margin: "0 0 6px", color: "var(--text-heading)", letterSpacing: "-0.02em" }}>
              Your Resume Portfolio
            </h1>
            <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Manage, edit, and score your ATS-friendly career documents in real time.
            </p>
          </div>
          <button
            className="btn-area-cta"
            onClick={() => setShowTemplateModal(true)}
            disabled={creating}
            style={{ padding: "12px 26px", fontSize: "0.9rem" }}
          >
            <Plus size={18} /> {creating ? "Creating…" : "Create New Resume"}
          </button>
        </div>

        {resumes.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 28 }}>
            {kpis.map((k, i) => {
              const Icon = k.icon;
              return (
                <div key={i} style={{ background: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: 16, padding: "18px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: k.bg, display: "grid", placeItems: "center", color: k.color }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: "1.5rem", fontWeight: 700, color: k.color === "#2D5016" ? "#2D5016" : k.color === "#B45309" ? "#B45309" : "var(--text-heading)", lineHeight: 1.1 }}>
                      {k.val}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500, marginTop: 4 }}>
                      {k.lbl}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Search Input */}
      {resumes.length > 0 && (
        <div style={{ marginBottom: 28, position: "relative", width: "100%" }}>
          <Search size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
          <input
            className="input"
            style={{ width: "100%", borderRadius: 9999, padding: "12px 20px 12px 46px", background: "#FFFFFF", border: "1px solid var(--border-light)", fontSize: "0.92rem", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}
            placeholder="Search by resume title, job role, or template name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      {/* Grid or Empty States */}
      {loading ? (
        <div className="app-loader"><div className="spinner" /></div>
      ) : resumes.length === 0 ? (
        <div style={{ padding: "64px 32px", background: "#FFFFFF", borderRadius: 20, textAlign: "center", border: "1px dashed var(--border-light)" }}>
          <FileStack size={44} style={{ color: "var(--primary)", margin: "0 auto 16px" }} />
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.6rem", fontWeight: 400, margin: "0 0 8px", color: "var(--text-heading)" }}>
            No Resumes in Workspace
          </h3>
          <p style={{ maxWidth: 460, margin: "0 auto 24px", color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Create your first resume to score it against target job descriptions and export print-ready PDFs.
          </p>
          <button className="btn-area-cta" onClick={() => setShowTemplateModal(true)} disabled={creating} style={{ padding: "12px 28px", fontSize: "0.9rem" }}>
            <Plus size={18} /> Create Your First Resume
          </button>
        </div>
      ) : filteredResumes.length === 0 ? (
        <div style={{ padding: "48px 24px", background: "#FFFFFF", borderRadius: 20, textAlign: "center", border: "1px solid var(--border-light)" }}>
          <Search size={32} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: 400, margin: "0 0 6px" }}>No matching resumes found</h3>
          <p style={{ color: "var(--text-muted)", margin: 0 }}>No resume matches "{search}". Try searching another keyword.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: 20, width: "100%" }}>
          {filteredResumes.map((r, i) => {
            const displayScore = r.lastScore ?? computeLiveScore(r).score;
            const isExcellent = displayScore >= 85;
            const isGood = displayScore >= 70;
            const badgeBg = isExcellent ? "#EBF5EA" : isGood ? "#FEF7E6" : "#FDF2F2";
            const badgeBorder = isExcellent ? "#D2E7C8" : isGood ? "#F5DEB3" : "#F5C6C7";
            const badgeColor = isExcellent ? "#2D5016" : isGood ? "#B45309" : "#9E2A2B";

            return (
              <motion.div
                key={r._id}
                style={{ background: "#FFFFFF", border: "1px solid var(--border-light)", borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 4px 16px rgba(0,0,0,0.03)" }}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.08)", borderColor: "var(--primary)" }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
              >
                <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-subtle)", gap: 8 }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "capitalize", color: "var(--primary)", background: "#FFFFFF", padding: "3px 10px", borderRadius: 9999, border: "1px solid var(--border-light)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <FileText size={12} /> {r.template || "Modern Clean"}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {new Date(r.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>

                <div style={{ padding: 18, flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", fontWeight: 600, color: "var(--text-heading)", margin: "0 0 6px", lineHeight: 1.3, wordBreak: "break-word" }}>
                      {r.title}
                    </h3>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ fontWeight: 600, color: "var(--text-body)" }}>{r.personal?.fullName || "Candidate"}</span>
                      {r.personal?.jobTitle && <span>• {r.personal.jobTitle}</span>}
                    </div>
                  </div>

                  <div style={{ background: badgeBg, border: `1px solid ${badgeBorder}`, borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: "auto" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: "1.2rem", fontWeight: 800, color: badgeColor }}>{displayScore}%</div>
                      <div style={{ fontSize: "0.78rem", fontWeight: 600, color: badgeColor }}>
                        {isExcellent ? "Excellent ATS Match" : isGood ? "Good Potential" : "Needs Optimization"}
                      </div>
                    </div>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 500 }}>Live Score</span>
                  </div>
                </div>

                <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border-light)", display: "flex", alignItems: "center", gap: 8, background: "#FFFFFF" }}>
                  <button className="btn-area-cta" style={{ flex: 1, padding: "8px 12px", fontSize: "0.82rem", justifyContent: "center" }} onClick={() => navigate(`/builder/${r._id}`)}>
                    <Pencil size={14} /> <span>Edit Resume</span>
                  </button>
                  <button className="icon-btn" style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--border-light)", background: "var(--bg-subtle)", display: "grid", placeItems: "center", cursor: "pointer" }} onClick={() => navigate(`/analyze/${r._id}`)} title="Analyze Job Match">
                    <Target size={15} color="var(--primary)" />
                  </button>
                  <button className="icon-btn" style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--border-light)", background: "var(--bg-subtle)", display: "grid", placeItems: "center", cursor: "pointer" }} onClick={() => duplicate(r._id)} title="Duplicate Resume">
                    <Copy size={14} color="var(--text-body)" />
                  </button>
                  <button className="icon-btn" style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--border-light)", background: "var(--bg-subtle)", display: "grid", placeItems: "center", cursor: "pointer" }} onClick={() => remove(r._id, r.title)} title="Delete Resume">
                    <Trash2 size={14} color="var(--danger)" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <TemplatePickerModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        selectedTemplate={selectedTemplate}
        onSelect={(id) => {
          setSelectedTemplate(id);
          createResume({ ...DEFAULT_RESUME, template: id });
        }}
      />
    </div>
  );
}
