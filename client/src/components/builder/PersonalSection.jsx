import { User } from "lucide-react";
import Section from "./Section.jsx";

export default function PersonalSection({ personal = {}, onChange }) {
  return (
    <Section icon={User} title="Personal details">
      <div className="grid-2">
        <div className="field">
          <label>Full name</label>
          <input
            className="input"
            value={personal.fullName || ""}
            onChange={(e) => onChange("fullName", e.target.value)}
            placeholder="Jane Doe"
          />
        </div>
        <div className="field">
          <label>Job title</label>
          <input
            className="input"
            value={personal.jobTitle || ""}
            onChange={(e) => onChange("jobTitle", e.target.value)}
            placeholder="Frontend Engineer"
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            className="input"
            type="email"
            value={personal.email || ""}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="jane@email.com"
          />
        </div>
        <div className="field">
          <label>Phone</label>
          <input
            className="input"
            value={personal.phone || ""}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="+1 555 123 4567"
          />
        </div>
        <div className="field">
          <label>Location</label>
          <input
            className="input"
            value={personal.location || ""}
            onChange={(e) => onChange("location", e.target.value)}
            placeholder="Berlin, Germany"
          />
        </div>
        <div className="field">
          <label>Website / Portfolio</label>
          <input
            className="input"
            value={personal.website || ""}
            onChange={(e) => onChange("website", e.target.value)}
            placeholder="janedoe.dev"
          />
        </div>
        <div className="field">
          <label>LinkedIn</label>
          <input
            className="input"
            value={personal.linkedin || ""}
            onChange={(e) => onChange("linkedin", e.target.value)}
            placeholder="linkedin.com/in/jane"
          />
        </div>
        <div className="field">
          <label>GitHub</label>
          <input
            className="input"
            value={personal.github || ""}
            onChange={(e) => onChange("github", e.target.value)}
            placeholder="github.com/jane"
          />
        </div>
      </div>
      <div className="field">
        <label>Professional summary</label>
        <textarea
          className="textarea"
          value={personal.summary || ""}
          onChange={(e) => onChange("summary", e.target.value)}
          placeholder="2–3 lines summarizing your experience, strengths and what you're looking for."
        />
      </div>
    </Section>
  );
}
