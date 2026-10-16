import { FolderGit2, Plus } from "lucide-react";
import Section, { ItemHeader } from "./Section.jsx";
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
          <ItemHeader
            title={`Project ${i + 1}`}
            index={i}
            total={items.length}
            onMove={onMoveItem}
            onRemove={onRemoveItem}
          />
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
