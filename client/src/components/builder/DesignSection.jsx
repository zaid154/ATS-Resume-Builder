import { Palette } from "lucide-react";
import Section from "./Section.jsx";
import { TEMPLATES, ACCENTS } from "../templates/index.jsx";

export default function DesignSection({
  selectedTemplate,
  selectedAccent,
  onPatch,
  onOpenTemplateModal,
}) {
  return (
    <Section icon={Palette} title="Design">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-soft)" }}>
          Template
        </label>
        {onOpenTemplateModal && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ fontSize: "0.78rem", padding: "2px 8px" }}
            onClick={onOpenTemplateModal}
          >
            All 16 Templates →
          </button>
        )}
      </div>

      <div className="template-picker" style={{ marginTop: 8 }}>
        {TEMPLATES.slice(0, 8).map((t) => (
          <div
            key={t.id}
            className={`template-opt ${selectedTemplate === t.id ? "active" : ""}`}
            onClick={() => onPatch({ template: t.id })}
          >
            <div className="template-thumb" />
            {t.name}
          </div>
        ))}
      </div>

      <label
        style={{
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "var(--text-soft)",
          display: "block",
          margin: "16px 0 8px",
        }}
      >
        Accent colour
      </label>
      <div className="accent-row">
        {ACCENTS.map((c) => (
          <span
            key={c}
            className={`accent-dot ${selectedAccent === c ? "active" : ""}`}
            style={{ background: c }}
            onClick={() => onPatch({ accent: c })}
          />
        ))}
        <label
          className="accent-dot custom-color-picker"
          title="Custom color"
          style={{
            background: selectedAccent || "#2563eb",
            display: "inline-grid",
            placeItems: "center",
          }}
        >
          <input
            type="color"
            value={selectedAccent || "#2563eb"}
            onChange={(e) => onPatch({ accent: e.target.value })}
            style={{ opacity: 0, width: 0, height: 0, cursor: "pointer" }}
          />
          <span style={{ color: "#fff", fontSize: "10px", fontWeight: "bold" }}>+</span>
        </label>
      </div>
    </Section>
  );
}
