import { FolderGit2, ChevronUp, ChevronDown, Trash2, Plus } from "lucide-react";
import Section from "./Section.jsx";
import TagInput from "./TagInput.jsx";

export default function ProjectsSection({
  items = [],
  onItemChange,
  onAddItem,
  onRemoveItem,
  onMoveItem,
}) {
  return (
    <Section icon={FolderGit2} title="Projects" count={items.length}>
      {items.map((pr, i) => (
        <div className="item-block" key={i}>
          <div className="item-head">
            <span>Project {i + 1}</span>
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
          <div className="field">
            <label>Name</label>
            <input
              className="input"
              value={pr.name || ""}
              onChange={(ev) => onItemChange(i, "name", ev.target.value)}
            />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              className="textarea"
              value={pr.description || ""}
              onChange={(ev) => onItemChange(i, "description", ev.target.value)}
            />
          </div>
          <div className="field">
            <label>Link</label>
            <input
              className="input"
              value={pr.link || ""}
              onChange={(ev) => onItemChange(i, "link", ev.target.value)}
            />
          </div>
          <div className="field">
            <label>Tech used</label>
            <TagInput
              value={pr.tech || []}
              onChange={(tech) => onItemChange(i, "tech", tech)}
            />
          </div>
        </div>
      ))}
      <button className="add-btn" type="button" onClick={onAddItem}>
        <Plus size={16} /> Add project
      </button>
    </Section>
  );
}
