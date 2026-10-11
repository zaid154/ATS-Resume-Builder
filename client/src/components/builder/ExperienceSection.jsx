import { Briefcase, ChevronUp, ChevronDown, Trash2, Plus } from "lucide-react";
import Section from "./Section.jsx";

export default function ExperienceSection({
  items = [],
  onItemChange,
  onAddItem,
  onRemoveItem,
  onMoveItem,
  onBulletChange,
  onAddBullet,
  onRemoveBullet,
}) {
  return (
    <Section icon={Briefcase} title="Experience" count={items.length}>
      {items.map((e, i) => (
        <div className="item-block" key={i}>
          <div className="item-head">
            <span>Experience {i + 1}</span>
            <div className="row" style={{ gap: 4 }}>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onMoveItem(i, -1)}
                disabled={i === 0}
                title="Move up"
              >
                <ChevronUp size={15} />
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onMoveItem(i, 1)}
                disabled={i === items.length - 1}
                title="Move down"
              >
                <ChevronDown size={15} />
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={() => onRemoveItem(i)}
                title="Remove"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Role</label>
              <input
                className="input"
                value={e.role || ""}
                onChange={(ev) => onItemChange(i, "role", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Company</label>
              <input
                className="input"
                value={e.company || ""}
                onChange={(ev) => onItemChange(i, "company", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Start</label>
              <input
                className="input"
                value={e.startDate || ""}
                onChange={(ev) => onItemChange(i, "startDate", ev.target.value)}
                placeholder="Jan 2022"
              />
            </div>
            <div className="field">
              <label>End</label>
              <input
                className="input"
                value={e.endDate || ""}
                onChange={(ev) => onItemChange(i, "endDate", ev.target.value)}
                placeholder="Present"
                disabled={e.current}
              />
            </div>
          </div>
          <div className="field">
            <label>Location</label>
            <input
              className="input"
              value={e.location || ""}
              onChange={(ev) => onItemChange(i, "location", ev.target.value)}
            />
          </div>
          <label className="row" style={{ fontSize: "0.85rem", gap: 6, marginBottom: 8 }}>
            <input
              type="checkbox"
              checked={Boolean(e.current)}
              onChange={(ev) => onItemChange(i, "current", ev.target.checked)}
            />
            I currently work here
          </label>
          <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-soft)" }}>
            Achievements
          </label>
          {(e.bullets || []).map((b, bi) => (
            <div className="bullet-row" key={bi}>
              <textarea
                className="textarea"
                value={b}
                onChange={(ev) => onBulletChange(i, bi, ev.target.value)}
                placeholder="Led… / Built… / Reduced… (start with an action verb, add numbers)"
              />
              <button
                className="icon-btn"
                type="button"
                onClick={() => onRemoveBullet(i, bi)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <button className="add-btn" type="button" onClick={() => onAddBullet(i)}>
            <Plus size={15} /> Add achievement
          </button>
        </div>
      ))}
      <button className="add-btn" type="button" onClick={onAddItem}>
        <Plus size={16} /> Add experience
      </button>
    </Section>
  );
}
