/**
 * ATS Resume Builder - Brand Logo
 * Modernist Geometric Mark (Concept 4 - Linear / Vercel style)
 */

export function LogoMark({ size = 38, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        flexShrink: 0,
        borderRadius: Math.round(size * 0.22),
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
        background: "#FFFFFF",
        border: "1px solid rgba(0, 0, 0, 0.06)",
        ...style,
      }}
    >
      {/* Left diagonal bar (Charcoal) */}
      <polygon points="38,18 53,18 23,82 8,82" fill="#18181B" />
      {/* Right diagonal bar (Emerald Green) */}
      <polygon points="47,18 62,18 92,82 77,82" fill="#10B981" />
      {/* Horizontal precision crossbar (Charcoal) */}
      <rect x="5" y="48" width="90" height="5.5" rx="1.5" fill="#18181B" />
    </svg>
  );
}

export default function Logo({
  size = "md",
  variant = "full",
  showBadge = false,
  badgeText = "ATS 90+",
  style = {},
  className = "",
}) {
  const sizes = {
    sm: { img: 28, fontSize: "1.15rem", badgeFont: "0.65rem", gap: "8px" },
    md: { img: 36, fontSize: "1.35rem", badgeFont: "0.7rem", gap: "10px" },
    lg: { img: 46, fontSize: "1.65rem", badgeFont: "0.75rem", gap: "12px" },
    xl: { img: 60, fontSize: "2.1rem", badgeFont: "0.85rem", gap: "14px" },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div
      className={`ats-brand-logo ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: s.gap,
        textDecoration: "none",
        userSelect: "none",
        ...style,
      }}
    >
      {/* Modernist Geometric Vector Icon */}
      <LogoMark size={s.img} />

      {/* Typography Lockup */}
      {variant !== "icon-only" && (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", lineHeight: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontFamily: "var(--font-sans)",
              fontSize: s.fontSize,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              color: "var(--text-heading)",
            }}
          >
            ATS
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#10B981",
                marginLeft: "3px",
                letterSpacing: "-0.01em",
              }}
            >
              Resume
            </span>
          </div>

          {showBadge && (
            <span
              style={{
                fontSize: s.badgeFont,
                fontWeight: 700,
                color: "#065F46",
                background: "#ECFDF5",
                padding: "2px 7px",
                borderRadius: "9999px",
                border: "1px solid #A7F3D0",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
              }}
            >
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
