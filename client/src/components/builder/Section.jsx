import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Section({ icon: Icon, title, count, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`section-block ${open ? "open" : "collapsed"}`}>
      <button type="button" className="section-head" onClick={() => setOpen(!open)}>
        <span className="section-head-left">
          {Icon && <Icon size={16} />}
          <span className="section-title">{title}</span>
          {typeof count === "number" && <span className="section-count">{count}</span>}
        </span>
        <ChevronDown size={16} className="chevron" />
      </button>
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}

export function ItemHeader({ title, index, total, onMove, onRemove }) {
  return (
    <div className="item-head">
      <span>{title}</span>
      <div className="row" style={{ gap: 4 }}>
        <button className="icon-btn" type="button" onClick={() => onMove(index, -1)} disabled={index === 0} title="Move up">
          <ChevronUp size={15} />
        </button>
        <button className="icon-btn" type="button" onClick={() => onMove(index, 1)} disabled={index === total - 1} title="Move down">
          <ChevronDown size={15} />
        </button>
        <button className="icon-btn" type="button" onClick={() => onRemove(index)} title="Remove">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
