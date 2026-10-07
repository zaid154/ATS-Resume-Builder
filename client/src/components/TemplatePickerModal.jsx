import { useState } from "react";
import { Palette, X, Check } from "lucide-react";
import { TEMPLATES } from "./templates/index.jsx";

const CATEGORIES = [
  "All",
  "Popular",
  "Clean",
  "Corporate",
  "Engineering",
  "Creative",
  "Leadership",
  "Academic",
];

export default function TemplatePickerModal({
  isOpen,
  onClose,
  selectedTemplate,
  onSelect,
}) {
  const [filter, setFilter] = useState("All");

  if (!isOpen) return null;

  const filtered = TEMPLATES.filter((t) => {
    if (filter === "All") return true;
    const q = filter.toLowerCase();
    const badge = (t.badge || "").toLowerCase();
    const desc = (t.desc || "").toLowerCase();
    const name = (t.name || "").toLowerCase();
    return badge.includes(q) || desc.includes(q) || name.includes(q);
  });

  return (
    <div className="preset-modal-backdrop" onClick={onClose}>
      <div
        className="preset-modal template-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <h3 style={{ display: "flex", alignItems: "center", gap: 8, margin: 0, fontSize: "1.25rem", color: "var(--text-heading)", fontFamily: "var(--font-sans)", fontWeight: 700 }}>
              <Palette size={20} style={{ color: "var(--primary)" }} /> Choose Resume Template
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Select from 16 ATS-friendly designs. Preview updates immediately.
            </p>
          </div>
          <button className="icon-btn" onClick={onClose} title="Close">
            <X size={20} />
          </button>
        </div>

        <div
          className="template-filter-scroll"
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            paddingBottom: 10,
            marginBottom: 16,
            borderBottom: "1px solid var(--border-light)",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              style={{
                padding: "5px 14px",
                borderRadius: "9999px",
                fontSize: "0.8rem",
                fontWeight: 600,
                border: filter === cat ? "1px solid var(--primary)" : "1px solid var(--border-light)",
                background: filter === cat ? "var(--primary)" : "var(--bg-subtle)",
                color: filter === cat ? "#ffffff" : "var(--text-body)",
                cursor: "pointer",
                transition: "all 0.15s ease",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {cat === "All" ? `All (${TEMPLATES.length})` : cat}
            </button>
          ))}
        </div>

        <div className="template-cards-grid">
          {filtered.map((t) => {
            const isSelected = selectedTemplate === t.id;
            return (
              <div
                key={t.id}
                className={`template-card-item ${isSelected ? "selected" : ""}`}
                onClick={() => {
                  onSelect(t.id);
                  onClose();
                }}
              >
                <div className="template-card-header">
                  <span className="template-card-title">{t.name}</span>
                  {t.badge && <span className="template-card-badge">{t.badge}</span>}
                </div>
                <p className="template-card-desc">{t.desc}</p>
                <div className="template-card-footer">
                  {isSelected ? (
                    <span className="template-card-active-label">
                      <Check size={13} /> Active Template
                    </span>
                  ) : (
                    <span className="template-card-select-label">Select Template →</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
