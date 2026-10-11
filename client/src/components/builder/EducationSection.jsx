import { GraduationCap, ChevronUp, ChevronDown, Trash2, Plus } from "lucide-react";
import Section from "./Section.jsx";

export default function EducationSection({
  items = [],
  onItemChange,
  onAddItem,
  onRemoveItem,
  onMoveItem,
}) {
  return (
    <Section icon={GraduationCap} title="Education" count={items.length}>
      {items.map((e, i) => (
        <div className="item-block" key={i}>
          <div className="item-head">
            <span>Education {i + 1}</span>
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
              <label>School</label>
              <input
                className="input"
                value={e.school || ""}
                onChange={(ev) => onItemChange(i, "school", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Degree</label>
              <input
                className="input"
                value={e.degree || ""}
                onChange={(ev) => onItemChange(i, "degree", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Field of study</label>
              <input
                className="input"
                value={e.field || ""}
                onChange={(ev) => onItemChange(i, "field", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Grade / GPA</label>
              <input
                className="input"
                value={e.grade || ""}
                onChange={(ev) => onItemChange(i, "grade", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>Start</label>
              <input
                className="input"
                value={e.startDate || ""}
                onChange={(ev) => onItemChange(i, "startDate", ev.target.value)}
              />
            </div>
            <div className="field">
              <label>End</label>
              <input
                className="input"
                value={e.endDate || ""}
                onChange={(ev) => onItemChange(i, "endDate", ev.target.value)}
              />
            </div>
          </div>
        </div>
      ))}
      <button className="add-btn" type="button" onClick={onAddItem}>
        <Plus size={16} /> Add education
      </button>
    </Section>
  );
}
