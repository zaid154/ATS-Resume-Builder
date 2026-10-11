import { Award, ChevronUp, ChevronDown, Trash2, Plus } from "lucide-react";
import Section from "./Section.jsx";
import TagInput from "./TagInput.jsx";

export default function CertificationsSection({
  certifications = [],
  languages = [],
  onCertChange,
  onAddCert,
  onRemoveCert,
  onMoveCert,
  onLanguagesChange,
}) {
  return (
    <Section icon={Award} title="Certifications & languages" defaultOpen={false}>
      {certifications.map((c, i) => (
        <div className="item-block" key={i}>
          <div className="item-head">
            <span>Certification {i + 1}</span>
            <div className="row" style={{ gap: 4 }}>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onMoveCert(i, -1)}
                disabled={i === 0}
                title="Move up"
              >
                <ChevronUp size={15} />
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onMoveCert(i, 1)}
                disabled={i === certifications.length - 1}
                title="Move down"
              >
                <ChevronDown size={15} />
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onRemoveCert(i)}
                title="Remove"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Name</label>
              <input
                className="input"
                value={c.name || ""}
                onChange={(ev) => onCertChange(i, "name", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Issuer</label>
              <input
                className="input"
                value={c.issuer || ""}
                onChange={(ev) => onCertChange(i, "issuer", ev.target.value)}
              />
            </div>
          </div>
        </div>
      ))}
      <button className="add-btn" type="button" onClick={onAddCert}>
        <Plus size={16} /> Add certification
      </button>
      <div className="field" style={{ marginTop: 16 }}>
        <label>Languages</label>
        <TagInput
          value={languages || []}
          onChange={onLanguagesChange}
          placeholder="e.g. English, Hindi, German"
        />
      </div>
    </Section>
  );
}
