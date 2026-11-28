import { Sun, Moon, SquareCode, Loader2 } from "lucide-react";
import { useTheme } from "./ThemeContext";

function SidebarButton({ icon: Icon, label, active, onClick }) {
  return (
    <div className="relative group">
      {active && (
        <span className="hidden sm:block absolute -left-[10px] top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-accent" />
      )}
      {active && (
        <span className="sm:hidden absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-accent" />
      )}
      <button
        onClick={onClick}
        title={label}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={`w-11 h-11 rounded-md flex items-center justify-center border transition-colors duration-150 active:scale-[0.98] ${
          active
            ? "text-textMain bg-raised border-transparent"
            : "text-muted border-transparent hover:text-textMain hover:bg-raised"
        }`}
      >
        <Icon size={18} />
      </button>
      <span className="hidden sm:block font-mono text-xs absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-30 bg-raised text-textMain border border-border">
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
      className="w-11 h-11 rounded-md flex items-center justify-center text-muted hover:text-textMain hover:bg-raised transition-colors duration-150 active:scale-[0.98]"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function LoadingState() {
  return (
    <div className="flex items-center gap-2 font-mono text-xs text-muted">
      <Loader2 size={14} className="animate-spin" />
      loading progress…
    </div>
  );
}

export function Sidebar({ tabs, activeTab, onTabChange }) {
  return (
    <aside className="order-2 sm:order-1 fixed sm:sticky sm:top-0 sm:h-screen bottom-0 left-0 right-0 w-full sm:w-16 h-16 flex flex-row sm:flex-col items-center justify-around sm:justify-start gap-0 sm:gap-4 py-0 sm:py-4 border-t sm:border-t-0 sm:border-r border-border shrink-0 z-20 bg-main">
      <div className="hidden sm:flex w-11 h-11 items-center justify-center text-textMain">
        <SquareCode size={20} />
      </div>

      <nav className="flex flex-row sm:flex-col gap-1 sm:gap-2">
        {tabs.map((t) => (
          <SidebarButton
            key={t.id}
            icon={t.icon}
            label={t.label}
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
