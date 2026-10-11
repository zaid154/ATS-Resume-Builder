import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  Check,
  Sparkles,
  Target,
  ChevronDown,
  FileJson,
  Upload,
  Copy,
  Save,
  Download,
  AlertTriangle,
} from "lucide-react";
import { scoreColor } from "../../lib/score.js";
import { PRESETS } from "../../lib/presets.js";

function getWordCount(data) {
  if (!data) return 0;
  const parts = [
    data.personal?.fullName,
    data.personal?.jobTitle,
    data.personal?.summary,
    ...(data.experience || []).flatMap((e) => [e.role, e.company, ...(e.bullets || [])]),
    ...(data.education || []).flatMap((ed) => [ed.degree, ed.field, ed.school]),
    ...(data.skills || []),
    ...(data.projects || []).flatMap((p) => [p.name, p.description, ...(p.tech || [])]),
    ...(data.certifications || []).map((c) => c.name),
  ].filter(Boolean);
  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean);
  return words.length;
}

export default function BuilderToolbar({
  id,
  data,
  saveState,
  liveStats,
  onPatch,
  onSave,
  onExportPDF,
  onExportJSON,
  onImportJSON,
  onCopyPlainText,
  onLoadPreset,
  fileInputRef,
}) {
  const navigate = useNavigate();
  const [showPresets, setShowPresets] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const totalWords = getWordCount(data);
  const readingMinutes = Math.max(1, Math.ceil(totalWords / 220));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowPresets(false);
        setShowMoreMenu(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="builder-toolbar">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => navigate("/dashboard")}
          title="Back to Dashboard"
        >
          <ArrowLeft size={16} />
        </button>

        <input
          className="title-input"
          value={data.title || ""}
          onChange={(e) => onPatch({ title: e.target.value })}
          placeholder="Resume title"
        />

        <div className="live-score-pill" style={{ borderColor: scoreColor(liveStats.score) }}>
          <span className="dot" style={{ background: scoreColor(liveStats.score) }} />
          <span>ATS Strength:</span>
          <strong style={{ color: scoreColor(liveStats.score) }}>{liveStats.score}/100</strong>
          <small>({liveStats.label})</small>
        </div>

        <div
          className="builder-word-count-pill"
          title={`Standard 1-page resumes target 450–700 words. Current: ${totalWords} words (~${readingMinutes} min read).`}
        >
          <strong>{totalWords}</strong> words
          <span style={{ opacity: 0.65 }}>· ~{readingMinutes}m read</span>
        </div>

        {liveStats.typos > 0 && (
          <span
            style={{
              color: "#dc2626",
              fontSize: "0.74rem",
              background: "#fef2f2",
              border: "1px solid #fecaca",
              padding: "3px 8px",
              borderRadius: "9999px",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              whiteSpace: "nowrap",
            }}
            title={`${liveStats.typos} spelling / gibberish issue(s) detected. ATS Score penalized.`}
          >
            <AlertTriangle size={13} /> {liveStats.typos} Typo{liveStats.typos > 1 ? "s" : ""} (-{liveStats.typos * 6} pts)
          </span>
        )}

        <span className={`save-state ${saveState}`} title="Autosaves automatically · Press Ctrl+S to save instantly">
          {saveState === "saving" ? (
            <>
              <Loader2 size={14} className="spin-inline" /> Saving…
            </>
          ) : saveState === "dirty" ? (
            <>Unsaved changes</>
          ) : (
            <>
              <Check size={14} /> Saved
            </>
          )}
        </span>

        <div className="toolbar-spacer" />

        {/* Action controls */}
        <div className="builder-toolbar-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowPresets(!showPresets)}
            title="Load sample resume preset"
          >
            <Sparkles size={15} /> Presets
          </button>

          <Link className="btn btn-ghost btn-sm" to={`/analyze/${id}`}>
            <Target size={15} /> Analyze
          </Link>

          <div className="more-menu-wrapper">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowMoreMenu(!showMoreMenu)}
            >
              Tools <ChevronDown size={14} />
            </button>
            {showMoreMenu && (
              <div className="more-menu-popover" onClick={() => setShowMoreMenu(false)}>
                <button type="button" className="more-menu-item" onClick={onExportJSON}>
                  <FileJson size={14} /> Backup JSON
                </button>
                <button
                  type="button"
                  className="more-menu-item"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} /> Import JSON
                </button>
                <button type="button" className="more-menu-item" onClick={onCopyPlainText}>
                  <Copy size={14} /> Copy Plain Text
                </button>
                <button type="button" className="more-menu-item" onClick={onSave} title="Save resume (Ctrl+S)">
                  <Save size={14} /> Save Snapshot
                  <kbd style={{ marginLeft: "auto", fontSize: "0.68rem", opacity: 0.6, background: "var(--bg-subtle)", padding: "1px 5px", borderRadius: "3px", border: "1px solid var(--border-light)" }}>Ctrl+S</kbd>
                </button>
              </div>
            )}
          </div>

          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={onImportJSON}
            style={{ display: "none" }}
          />

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onExportPDF}
            title="Download ATS-Friendly PDF (Ctrl+P)"
          >
            <Download size={15} /> Download PDF
          </button>
        </div>
      </div>

      {/* Preset Modal Selector */}
      {showPresets && (
        <div className="preset-modal-backdrop" onClick={() => setShowPresets(false)}>
          <div className="preset-modal" onClick={(e) => e.stopPropagation()}>
            <h3>
              <Sparkles size={18} style={{ verticalAlign: "-3px", color: "var(--primary)" }} /> Choose a Sample Preset
            </h3>
            <p className="rc-sub">
              Load a sample resume to quickly test templates or get started.
            </p>
            <div className="preset-list">
              {PRESETS.map((p) => (
                <div
                  className="preset-card"
                  key={p.id}
                  onClick={() => {
                    onLoadPreset(p.data);
                    setShowPresets(false);
                  }}
                >
                  <h4>{p.name}</h4>
                  <p>{p.data.personal.summary.slice(0, 100)}…</p>
                  <div className="preset-tags">
                    {p.data.skills.slice(0, 5).map((s) => (
                      <span className="tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => setShowPresets(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
