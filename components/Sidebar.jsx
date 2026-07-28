import { Sun, Moon, SquareCode } from "lucide-react";
import { useTheme, panelStyle } from "./ThemeContext";

function SidebarButton({ icon: Icon, label, active, onClick, colorKey }) {
  const c = useTheme();
  const color = c[colorKey] || c.blue;
  return (
    <div className="relative group">
      {active && (
        <span
          className="hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-5 rounded-full"
          style={{ background: color }}
        />
      )}
      {active && (
        <span
          className="sm:hidden absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full"
          style={{ background: color }}
        />
      )}
      <button
        onClick={onClick}
        title={label}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className="devlab-nav-btn w-11 h-11 rounded-lg flex items-center justify-center border"
        style={{
          borderColor: active ? color + "55" : "transparent",
          background: active ? color + "1A" : "transparent",
          color: active ? color : c.muted,
        }}
      >
        <Icon size={18} />
      </button>
      <span
        className="hidden sm:block devlab-font-mono text-[11px] absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-30"
        style={{ background: c.raised, color: c.text, border: `1px solid ${c.border}` }}
      >
        {label}
      </span>
    </div>
  );
}

function ThemeToggleButton() {
  const c = useTheme();
  const { mode, toggle } = c;
  const isDark = mode === "dark";
  return (
    <button
      onClick={toggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label="Toggle light or dark theme"
      className="devlab-nav-btn devlab-btn relative flex items-center rounded-full border p-0.5 shrink-0"
      style={{ borderColor: c.border, background: c.raised, width: 60, height: 30 }}
    >
      <span
        className="absolute top-0.5 rounded-full transition-transform duration-200"
        style={{
          width: 26, height: 26,
          background: isDark ? c.purple : c.amber,
          transform: isDark ? "translateX(2px)" : "translateX(30px)",
        }}
      />
      <span className="relative z-10 w-1/2 flex items-center justify-center" style={{ color: isDark ? "#0D1117" : c.muted }}>
        <Moon size={13} />
      </span>
      <span className="relative z-10 w-1/2 flex items-center justify-center" style={{ color: isDark ? c.muted : "#0D1117" }}>
        <Sun size={13} />
      </span>
    </button>
  );
}

export function LoadingState() {
  const c = useTheme();
  return (
    <div className="flex items-center gap-2 devlab-font-mono text-xs" style={{ color: c.muted }}>
      <span className="w-3 h-3 rounded-full border-2 animate-spin" style={{ borderColor: c.border, borderTopColor: c.green }} />
      loading progress…
    </div>
  );
}

export function Sidebar({ tabs, activeTab, onTabChange }) {
  const c = useTheme();
  return (
    <aside
      className="order-2 sm:order-1 fixed sm:static bottom-0 left-0 right-0 sm:inset-auto w-full sm:w-16 h-16 sm:h-auto flex flex-row sm:flex-col items-center justify-around sm:justify-start gap-0 sm:gap-4 py-0 sm:py-4 border-t sm:border-t-0 sm:border-r shrink-0 z-20"
      style={panelStyle(c)}
    >
      <div className="hidden sm:flex w-8 h-8 rounded-md items-center justify-center" style={{ background: c.blue + "1A" }}>
        <SquareCode size={17} color={c.blue} />
      </div>

      <nav className="flex flex-row sm:flex-col gap-1 sm:gap-2">
        {tabs.map((t) => (
          <SidebarButton
            key={t.id}
            icon={t.icon}
            label={t.label}
            colorKey={t.colorKey}
            active={activeTab === t.id}
            onClick={() => onTabChange(t.id)}
          />
        ))}
      </nav>

      <div className="hidden sm:block flex-1" />
      <div className="hidden sm:block">
        <ThemeToggleButton />
      </div>
    </aside>
  );
}
