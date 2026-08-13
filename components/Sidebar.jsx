import { Sun, Moon, SquareCode, Loader2 } from "lucide-react";
import { useTheme } from "./ThemeContext";

function SidebarButton({ icon: Icon, label, active, onClick, colorKey }) {
  // Mapping colorKeys to tailwind utilities since dynamic interpolation isn't fully safe without safelisting
  const activeClasses = {
    amber: "text-amber bg-amber/10 border-amber/30",
    blue: "text-blue bg-blue/10 border-blue/30",
    green: "text-green bg-green/10 border-green/30",
    red: "text-red bg-red/10 border-red/30",
    purple: "text-purple bg-purple/10 border-purple/30",
    cyan: "text-cyan bg-cyan/10 border-cyan/30",
  }[colorKey] || "text-blue bg-blue/10 border-blue/30";

  const inactiveClasses = "text-muted border-transparent hover:bg-raised";

  return (
    <div className="relative group">
      {active && (
        <span
          className="hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-5 rounded-full"
          style={{ backgroundColor: `rgb(var(--accent-${colorKey}))` }}
        />
      )}
      {active && (
        <span
          className="sm:hidden absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full"
          style={{ backgroundColor: `rgb(var(--accent-${colorKey}))` }}
        />
      )}
      <button
        onClick={onClick}
        title={label}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-200 hover:scale-105 active:scale-95 ${active ? activeClasses : inactiveClasses}`}
      >
        <Icon size={18} />
      </button>
      <span
        className="hidden sm:block font-mono text-[11px] absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:translate-x-1 pointer-events-none transition-all z-30 bg-raised text-textMain border border-border shadow-lg"
      >
        {label}
      </span>
    </div>
  );
}

function ThemeToggleButton() {
  const { mode, toggle } = useTheme();
  const isDark = mode === "dark";
  return (
    <button
      onClick={toggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label="Toggle light or dark theme"
      className="relative flex items-center rounded-full border border-border p-0.5 shrink-0 bg-raised shadow-inner transition-transform active:scale-95"
      style={{ width: 60, height: 30 }}
    >
      <span
        className="absolute top-0.5 rounded-full transition-all duration-300 shadow-sm"
        style={{
          width: 26, height: 26,
          backgroundColor: isDark ? 'rgb(var(--accent-purple))' : 'rgb(var(--accent-amber))',
          transform: isDark ? "translateX(2px)" : "translateX(30px)",
        }}
      />
      <span className={`relative z-10 w-1/2 flex items-center justify-center transition-colors ${isDark ? 'text-panel' : 'text-muted'}`}>
        <Moon size={13} strokeWidth={isDark ? 3 : 2} />
      </span>
      <span className={`relative z-10 w-1/2 flex items-center justify-center transition-colors ${isDark ? 'text-muted' : 'text-main'}`}>
        <Sun size={13} strokeWidth={isDark ? 2 : 3} />
      </span>
    </button>
  );
}

export function LoadingState() {
  return (
    <div className="flex items-center gap-2 font-mono text-xs text-muted">
      <Loader2 size={14} className="animate-spin text-green" />
      loading progress…
    </div>
  );
}

export function Sidebar({ tabs, activeTab, onTabChange }) {
  return (
    <aside
      className="order-2 sm:order-1 fixed sm:static bottom-0 left-0 right-0 sm:inset-auto w-full sm:w-16 h-16 sm:h-auto flex flex-row sm:flex-col items-center justify-around sm:justify-start gap-0 sm:gap-4 py-0 sm:py-4 border-t sm:border-t-0 sm:border-r border-border shrink-0 z-20 glass-panel sm:glass-panel-none sm:bg-panel"
    >
      <div className="hidden sm:flex w-9 h-9 rounded-xl items-center justify-center bg-blue/10 text-blue shadow-sm">
        <SquareCode size={20} />
      </div>

      <nav className="flex flex-row sm:flex-col gap-1 sm:gap-3">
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
      <div className="hidden sm:block mb-2">
        <ThemeToggleButton />
      </div>
    </aside>
  );
}
