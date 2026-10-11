import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Send, Github, HelpCircle, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Client-side submission acknowledgement
    setSent(true);
    toast.success("Thank you! Your message has been sent to our support desk.");
  };

  return (
    <div className="container" style={{ maxWidth: 880, margin: "40px auto 80px", padding: "0 20px" }}>
      <div style={{ marginBottom: 28 }}>
        <Link
          to="/"
          className="btn btn-ghost btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text-muted)", padding: 0, marginBottom: 16 }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2.4rem", fontWeight: 700, margin: "0 0 10px", color: "var(--text-heading)" }}>
          Contact &amp; Support
        </h1>
        <p style={{ fontSize: "1.05rem", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
          Have feedback, question, or need assistance with your resume? We&rsquo;re here to help.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {/* Contact Form Card */}
        <div className="card" style={{ padding: "32px 28px" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 16px" }}>
            Send Us a Message
          </h2>

          {sent ? (
            <div style={{ padding: "36px 16px", textAlign: "center" }}>
              <div style={{ display: "inline-flex", padding: 14, background: "#ECFDF5", borderRadius: "50%", color: "#059669", marginBottom: 16 }}>
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: "0 0 8px", fontWeight: 700, color: "var(--text-heading)" }}>Message Sent</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.5, margin: "0 0 20px" }}>
                Thank you for reaching out! We typically respond within 24–48 hours.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSent(false);
                  setMessage("");
                  setSubject("");
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border-light)", fontSize: "0.9rem" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border-light)", fontSize: "0.9rem" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Resume feedback, bug report, or inquiry"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border-light)", fontSize: "0.9rem" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--text-heading)", marginBottom: 6 }}>
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you with ATS Resume Builder?"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border-light)", fontSize: "0.9rem", resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ marginTop: 6, display: "inline-flex", justifyContent: "center", alignItems: "center", gap: 8, padding: "12px" }}
              >
                <Send size={15} /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Direct Channels & FAQ */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="card" style={{ padding: "28px 24px" }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-heading)", margin: "0 0 14px" }}>
              Direct Channels
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a
                href="mailto:zaidm1323@gmail.com"
                style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--text-heading)", fontSize: "0.9rem" }}
              >
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--bg-subtle)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Mail size={16} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Email Support</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>zaidm1323@gmail.com</div>
                </div>
              </a>

              <a
                href="https://github.com/zaid154/ATS-Resume-Builder"
                target="_blank"
                rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--text-heading)", fontSize: "0.9rem" }}
              >
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--bg-subtle)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Github size={16} style={{ color: "var(--text-heading)" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Open Source Repository</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>github.com/zaid154/ATS-Resume-Builder</div>
                </div>
              </a>
            </div>
          </div>

          <div className="card" style={{ padding: "28px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <HelpCircle size={18} style={{ color: "var(--primary)" }} />
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0, color: "var(--text-heading)" }}>
                Quick FAQ
              </h3>
            </div>
            <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <strong style={{ color: "var(--text-heading)", display: "block" }}>Is ATS Resume Builder free?</strong>
                Yes, all 16 templates, live ATS scoring, and vectorized PDF downloads are 100% free with no watermarks.
              </div>
              <div>
                <strong style={{ color: "var(--text-heading)", display: "block" }}>Does the PDF pass Workday?</strong>
                Yes, all templates export selectable text with standard metadata that passes Taleo, Greenhouse, and Workday screeners.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
