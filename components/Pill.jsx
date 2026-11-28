// Filter chip. Active is a surface step, not a hue: the accent is reserved for the one thing that matters per screen.
export function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-colors duration-150 active:scale-[0.98] ${
        active
          ? "border-textMain/20 text-textMain bg-raised"
          : "border-border text-muted bg-transparent hover:text-textMain hover:bg-raised"
      }`}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children }) {
  return <div className="font-mono text-xs mb-2 text-amber">// {children}</div>;
}
