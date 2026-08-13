export function Pill({ active, onClick, children, colorKey = "blue" }) {
  const activeClasses = {
    amber: "border-amber text-amber bg-amber/10",
    blue: "border-blue text-blue bg-blue/10",
    green: "border-green text-green bg-green/10",
    red: "border-red text-red bg-red/10",
    purple: "border-purple text-purple bg-purple/10",
    cyan: "border-cyan text-cyan bg-cyan/10",
    muted: "border-muted text-muted bg-muted/10",
  }[colorKey] || "border-blue text-blue bg-blue/10";

  const inactiveClasses = "border-border text-muted bg-transparent hover:bg-raised";

  return (
    <button
      onClick={onClick}
      className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-all active:scale-95 ${active ? activeClasses : inactiveClasses}`}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children, colorKey = "muted" }) {
  const textClass = {
    amber: "text-amber",
    blue: "text-blue",
    green: "text-green",
    red: "text-red",
    purple: "text-purple",
    cyan: "text-cyan",
    muted: "text-muted",
  }[colorKey] || "text-muted";

  return (
    <div className={`font-mono text-xs tracking-wide mb-2 ${textClass}`}>
      // {children}
    </div>
  );
}
