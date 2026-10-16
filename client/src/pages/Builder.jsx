import { useEffect, useRef, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Wrench,
  ZoomIn,
  ZoomOut,
  Eye,
  Maximize2,
  X,
  Palette,
  ChevronDown,
  Download,
  Pencil,
  FileText,
} from "lucide-react";
import api, { apiError } from "../api/client.js";
import ResumePreview, { TEMPLATES } from "../components/templates/index.jsx";
import Section from "../components/builder/Section.jsx";
import TagInput from "../components/builder/TagInput.jsx";
import TemplatePickerModal from "../components/TemplatePickerModal.jsx";
import BuilderToolbar from "../components/builder/BuilderToolbar.jsx";
import PersonalSection from "../components/builder/PersonalSection.jsx";
import ExperienceSection from "../components/builder/ExperienceSection.jsx";
import EducationSection from "../components/builder/EducationSection.jsx";
import ProjectsSection from "../components/builder/ProjectsSection.jsx";
import CertificationsSection from "../components/builder/CertificationsSection.jsx";
import DesignSection from "../components/builder/DesignSection.jsx";
import { computeLiveScore } from "../lib/liveScore.js";

const BLANK = {
  experience: { company: "", role: "", location: "", startDate: "", endDate: "", current: false, bullets: [""] },
  education: { school: "", degree: "", field: "", startDate: "", endDate: "", grade: "" },
  projects: { name: "", description: "", link: "", tech: [] },
  certifications: { name: "", issuer: "", date: "" },
};

function ResumeCanvas({ data, scale = 0.7, shadow = "0 10px 30px rgba(0, 0, 0, 0.12)" }) {
  return (
    <div
      style={{
        width: `${Math.round(780 * scale)}px`,
        height: `${Math.round(1040 * scale)}px`,
        position: "relative",
        margin: "0 auto",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "780px",
          transformOrigin: "top left",
          transform: `scale(${scale})`,
          boxShadow: shadow,
          background: "#ffffff",
          borderRadius: 4,
        }}
      >
        <ResumePreview data={data} />
      </div>
    </div>
  );
}

export default function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [saveState, setSaveState] = useState("saved");
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [zoom, setZoom] = useState(() => {
    if (typeof window !== "undefined" && window.innerWidth <= 640) {
      const avail = window.innerWidth - 32;
      return Math.min(0.44, Math.max(0.35, Math.floor((avail / 780) * 100) / 100));
    }
    return 0.7;
  });
  const [fullPreview, setFullPreview] = useState(false);
  const [mobileTab, setMobileTab] = useState("edit");
  const skipSave = useRef(true);
  const fileInputRef = useRef(null);

  // Load resume data
  useEffect(() => {
    let alive = true;
    api
      .get(`/resumes/${id}`)
      .then((res) => { if (alive) setData(res.data.resume); })
      .catch((err) => {
        toast.error(apiError(err, "Resume not found"));
        navigate("/dashboard");
      });
    return () => { alive = false; };
  }, [id, navigate]);

  const save = useCallback(async (snapshot) => {
    setSaveState("saving");
    try {
      const currentScore = computeLiveScore(snapshot).score;
      // eslint-disable-next-line no-unused-vars
      const { _id, user, createdAt, updatedAt, __v, ...payload } = snapshot;
      await api.put(`/resumes/${id}`, { ...payload, lastScore: currentScore });
      setSaveState("saved");
    } catch (err) {
      toast.error(apiError(err, "Save failed"));
      setSaveState("dirty");
    }
  }, [id]);

  // Autosave
  useEffect(() => {
    if (!data) return;
    if (skipSave.current) { skipSave.current = false; return; }
    setSaveState("dirty");
    const t = setTimeout(() => save(data), 1100);
    return () => clearTimeout(t);
  }, [data, save]);

  // Warn on unsaved changes
  useEffect(() => {
    const handler = (e) => {
      if (saveState !== "saved") { e.preventDefault(); e.returnValue = ""; }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [saveState]);

  const exportPDF = useCallback(() => {
    if (!data) return;
    const prev = document.title;
    document.title = data.title || "resume";
    window.print();
    setTimeout(() => { document.title = prev; }, 600);
  }, [data]);

  // Keyboard shortcuts (Ctrl+S, Ctrl+P, Esc)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (data) { save(data); toast.success("Resume saved (Ctrl+S)"); }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        exportPDF();
      } else if (e.key === "Escape") {
        setShowTemplateModal(false);
        setFullPreview(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [data, save, exportPDF]);

  // Update helpers
  const patch = (partial) => setData((d) => ({ ...d, ...partial }));
  const setPersonal = (key, val) => setData((d) => ({ ...d, personal: { ...d.personal, [key]: val } }));

  const setItem = (section, index, key, val) =>
    setData((d) => {
      const list = [...d[section]];
      list[index] = { ...list[index], [key]: val };
      return { ...d, [section]: list };
    });

  const addItem = (section) =>
    setData((d) => ({ ...d, [section]: [...d[section], { ...BLANK[section] }] }));

  const removeItem = (section, index) =>
    setData((d) => ({ ...d, [section]: d[section].filter((_, i) => i !== index) }));

  const moveItem = (section, index, dir) =>
    setData((d) => {
      const list = [...d[section]];
      const target = index + dir;
      if (target < 0 || target >= list.length) return d;
      const [moved] = list.splice(index, 1);
      list.splice(target, 0, moved);
      return { ...d, [section]: list };
    });

  const setBullet = (ei, bi, val) =>
    setData((d) => {
      const exp = [...d.experience];
      const bullets = [...exp[ei].bullets];
      bullets[bi] = val;
      exp[ei] = { ...exp[ei], bullets };
      return { ...d, experience: exp };
    });

  const addBullet = (ei) =>
    setData((d) => {
      const exp = [...d.experience];
      exp[ei] = { ...exp[ei], bullets: [...exp[ei].bullets, ""] };
      return { ...d, experience: exp };
    });

  const removeBullet = (ei, bi) =>
    setData((d) => {
      const exp = [...d.experience];
      exp[ei] = { ...exp[ei], bullets: exp[ei].bullets.filter((_, i) => i !== bi) };
      return { ...d, experience: exp };
    });

  const exportJSON = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.title || "resume").toLowerCase().replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("JSON backup exported!");
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid structure");
        setData((prev) => ({
          ...prev,
          title: parsed.title || prev.title,
          template: parsed.template || prev.template,
          accent: parsed.accent || prev.accent,
          personal: parsed.personal || prev.personal,
          experience: Array.isArray(parsed.experience) ? parsed.experience : prev.experience,
          education: Array.isArray(parsed.education) ? parsed.education : prev.education,
          skills: Array.isArray(parsed.skills) ? parsed.skills : prev.skills,
          projects: Array.isArray(parsed.projects) ? parsed.projects : prev.projects,
          certifications: Array.isArray(parsed.certifications) ? parsed.certifications : prev.certifications,
          languages: Array.isArray(parsed.languages) ? parsed.languages : prev.languages,
        }));
        toast.success("Resume data imported successfully!");
      } catch (err) {
        toast.error(`Import failed: ${err.message || "Invalid JSON"}`);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const copyPlainText = () => {
    if (!data) return;
    const p = data.personal || {};
    const lines = [
      p.fullName,
      p.jobTitle,
      [p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean).join(" | "),
      p.summary ? `\nSUMMARY:\n${p.summary}` : "",
      data.experience?.length ? `\nEXPERIENCE:\n` + data.experience.map((e) => `${e.role || ""} - ${e.company || ""} (${e.startDate || ""} - ${e.current ? "Present" : e.endDate || ""})\n` + (e.bullets || []).filter(Boolean).map((b) => `• ${b}`).join("\n")).join("\n\n") : "",
      data.education?.length ? `\nEDUCATION:\n` + data.education.map((ed) => `${ed.degree || ""} in ${ed.field || ""} - ${ed.school || ""}`).join("\n") : "",
      data.skills?.length ? `\nSKILLS:\n${data.skills.join(", ")}` : "",
    ].filter(Boolean).join("\n");
    navigator.clipboard.writeText(lines);
    toast.success("Plain text resume copied to clipboard!");
  };

  const loadPreset = (presetData) => {
    if (window.confirm("Replace current content with this sample preset?")) {
      patch(presetData);
      toast.success("Preset loaded!");
    }
  };

  const handleFit = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 640) {
      const avail = window.innerWidth - 32;
      setZoom(Math.min(0.44, Math.max(0.35, Math.floor((avail / 780) * 100) / 100)));
    } else {
      setZoom(0.7);
    }
  };

  const switchToPreview = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 640 && zoom > 0.45) {
      handleFit();
    }
    setMobileTab("preview");
  };

  const liveStats = data ? computeLiveScore(data) : { score: 0, label: "Empty", typos: 0 };

  if (!data) {
    return <div className="app-loader"><div className="spinner" /></div>;
  }

  return (
    <div className="builder-workspace">
      <BuilderToolbar
        id={id}
        data={data}
        saveState={saveState}
        liveStats={liveStats}
        onPatch={patch}
        onSave={() => save(data)}
        onExportPDF={exportPDF}
        onExportJSON={exportJSON}
        onImportJSON={importJSON}
        onCopyPlainText={copyPlainText}
        onLoadPreset={loadPreset}
        fileInputRef={fileInputRef}
      />

      <TemplatePickerModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        selectedTemplate={data?.template}
        onSelect={(tId) => { patch({ template: tId }); toast.success("Template changed"); }}
      />

      {/* Mobile Tab Switcher */}
      <div className="builder-mobile-tabs">
        <button type="button" className={`builder-tab-btn ${mobileTab === "edit" ? "active" : ""}`} onClick={() => setMobileTab("edit")}>
          <Pencil size={13} /> <span>Editor</span>
        </button>
        <button type="button" className={`builder-tab-btn ${mobileTab === "preview" ? "active" : ""}`} onClick={switchToPreview}>
          <Eye size={13} /> <span>Preview ({liveStats.score}%)</span>
        </button>
      </div>

      <div className="builder-body">
        {/* Editor Panel */}
        <div className={`editor-scroll-panel ${mobileTab === "edit" ? "mobile-active" : "mobile-hidden"}`}>
          <PersonalSection personal={data.personal} onChange={setPersonal} />

          <ExperienceSection
            items={data.experience}
            onItemChange={(i, key, val) => setItem("experience", i, key, val)}
            onAddItem={() => addItem("experience")}
            onRemoveItem={(i) => removeItem("experience", i)}
            onMoveItem={(i, dir) => moveItem("experience", i, dir)}
            onBulletChange={setBullet}
            onAddBullet={addBullet}
            onRemoveBullet={removeBullet}
          />

          <EducationSection
            items={data.education}
            onItemChange={(i, key, val) => setItem("education", i, key, val)}
            onAddItem={() => addItem("education")}
            onRemoveItem={(i) => removeItem("education", i)}
            onMoveItem={(i, dir) => moveItem("education", i, dir)}
          />

          <Section icon={Wrench} title="Skills" count={(data.skills || []).length}>
            <TagInput
              value={data.skills || []}
              onChange={(skills) => patch({ skills })}
              placeholder="e.g. React, Node.js, TypeScript — Enter to add"
            />
          </Section>

          <ProjectsSection
            items={data.projects}
            onItemChange={(i, key, val) => setItem("projects", i, key, val)}
            onAddItem={() => addItem("projects")}
            onRemoveItem={(i) => removeItem("projects", i)}
            onMoveItem={(i, dir) => moveItem("projects", i, dir)}
          />

          <CertificationsSection
            certifications={data.certifications}
            languages={data.languages}
            onCertChange={(i, key, val) => setItem("certifications", i, key, val)}
            onAddCert={() => addItem("certifications")}
            onRemoveCert={(i) => removeItem("certifications", i)}
            onMoveCert={(i, dir) => moveItem("certifications", i, dir)}
            onLanguagesChange={(languages) => patch({ languages })}
          />

          <DesignSection
            selectedTemplate={data.template}
            selectedAccent={data.accent}
            onPatch={patch}
            onOpenTemplateModal={() => setShowTemplateModal(true)}
          />
        </div>

        {/* Live Preview Panel */}
        <div className={`preview-sticky-panel ${mobileTab === "preview" ? "mobile-active" : "mobile-hidden"}`}>
          <div className="preview-controls">
            <div className="preview-controls-left">
              <span className="pv-label"><Eye size={14} /> Live Canvas</span>
              <button type="button" className="btn-template-select-trigger" onClick={() => setShowTemplateModal(true)} title="Choose Resume Template">
                <Palette size={13} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <span className="btn-template-name">{TEMPLATES.find((t) => t.id === data.template)?.name || "Modern Corporate"}</span>
                <ChevronDown size={12} style={{ opacity: 0.6, flexShrink: 0 }} />
              </button>
              <span className="pv-page-badge"><FileText size={12} /> 1 Page A4</span>
            </div>

            <div className="preview-controls-right">
              <button type="button" className="btn btn-ghost btn-sm" style={{ padding: "3px 7px" }} onClick={() => setZoom((z) => Math.max(0.35, Math.round((z - 0.05) * 100) / 100))} title="Zoom out">
                <ZoomOut size={13} />
              </button>
              <span className="zoom-val">{Math.round(zoom * 100)}%</span>
              <button type="button" className="btn btn-ghost btn-sm" style={{ padding: "3px 7px" }} onClick={() => setZoom((z) => Math.min(1.2, Math.round((z + 0.05) * 100) / 100))} title="Zoom in">
                <ZoomIn size={13} />
              </button>
              <button type="button" className="btn btn-ghost btn-sm" style={{ padding: "3px 8px", fontSize: "0.75rem" }} onClick={handleFit} title="Fit to screen">Fit</button>
              <button type="button" className="btn btn-ghost btn-sm" style={{ padding: "3px 7px" }} onClick={() => setFullPreview(true)} title="Full screen view">
                <Maximize2 size={13} />
              </button>
            </div>
          </div>

          <div className="preview-frame">
            <ResumeCanvas data={data} scale={zoom} />
          </div>
        </div>
      </div>

      {mobileTab === "edit" && (
        <button type="button" className="mobile-preview-fab" onClick={switchToPreview} title="View Live Resume Preview">
          <Eye size={16} /> <span>Preview PDF</span> <span className="fab-score-tag">{liveStats.score}%</span>
        </button>
      )}

      {/* Fullscreen Preview Modal */}
      {fullPreview && (
        <div className="fullscreen-modal-backdrop" onClick={() => setFullPreview(false)}>
          <div className="fullscreen-modal-head" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Eye size={17} color="#A3E635" />
              <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#FFFFFF" }}>Resume Preview</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={exportPDF} style={{ padding: "6px 10px", fontSize: "0.78rem" }}>
                <Download size={13} /> <span>PDF</span>
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFullPreview(false)} style={{ color: "#FFFFFF", padding: "6px 10px" }}>
                <X size={14} /> <span>Close</span>
              </button>
            </div>
          </div>
          <div className="fullscreen-modal-body" onClick={(e) => e.stopPropagation()}>
            <ResumeCanvas
              data={data}
              scale={typeof window !== "undefined" && window.innerWidth <= 640 ? Math.min(0.44, Math.max(0.35, (window.innerWidth - 32) / 780)) : 0.85}
              shadow="0 12px 40px rgba(0, 0, 0, 0.5)"
            />
          </div>
        </div>
      )}
    </div>
  );
}
