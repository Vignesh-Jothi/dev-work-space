import { useTheme } from "./ThemeContext";

export function Pill({ active, onClick, children, colorKey = "blue" }) {
  const c = useTheme();
  const color = c[colorKey] || c.blue;
  return (
    <button
      onClick={onClick}
      className="devlab-font-mono devlab-btn text-xs px-3 py-1.5 rounded-full border transition-colors"
      style={{
        borderColor: active ? color : c.border,
        color: active ? color : c.muted,
        background: active ? color + "1A" : "transparent",
      }}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children, colorKey = "muted" }) {
  const c = useTheme();
  return (
    <div className="devlab-font-mono text-xs tracking-wide mb-2" style={{ color: c[colorKey] || c.muted }}>
      // {children}
    </div>
  );
}
