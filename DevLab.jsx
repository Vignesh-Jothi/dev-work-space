import React, { useState, useEffect } from "react";
import { BookOpen, Calculator, Terminal, Bot, Network } from "lucide-react";
import {
  ThemeCtx, THEMES, useTheme, FONT_STYLE,
  LearnTab, PlaygroundTab, DsaTab, AgentsTab, SystemDesignTab, Sidebar, LoadingState
} from "./components";

const TAB_META = [
  { id: "learn", label: "learn.md", desc: "Curated signal — what to pick up, what to put down", colorKey: "amber", icon: BookOpen },
  { id: "playground", label: "playground.js", desc: "An interactive sandbox for functions and numbers", colorKey: "blue", icon: Calculator },
  { id: "dsa", label: "dsa practice", desc: "Practice problems in the language you actually use", colorKey: "green", icon: Terminal },
  { id: "agents", label: "agents.md", desc: "Write and preview context files for AI coding agents", colorKey: "purple", icon: Bot },
  { id: "sysdesign", label: "system-design.md", desc: "Core patterns, a capacity estimator, and curated resources", colorKey: "cyan", icon: Network },
];

function DevLabInner() {
  const c = useTheme();
  const [activeTab, setActiveTab] = useState("learn");
  const [solved, setSolved] = useState(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage?.get("dsa-solved");
        if (res?.value) setSolved(new Set(JSON.parse(res.value)));
      } catch (e) { /* no saved progress yet */ }
      setLoaded(true);
    })();
  }, []);

  const active = TAB_META.find((t) => t.id === activeTab);
  const activeColor = c[active.colorKey];

  return (
    <div className="min-h-screen devlab-font-sans flex flex-col sm:flex-row" style={{ background: c.bg }}>
      <style>{FONT_STYLE}</style>

      <Sidebar tabs={TAB_META} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="order-1 sm:order-2 flex-1 flex flex-col min-w-0">
        <header
          className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b backdrop-blur"
          style={{ borderColor: c.border, background: c.bg + "E6" }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0" style={{ background: activeColor + "1A" }}>
              <active.icon size={14} color={activeColor} />
            </div>
            <div className="min-w-0">
              <div className="devlab-font-mono text-xs font-semibold truncate" style={{ color: c.text }}>{active.label}</div>
              <div className="devlab-font-sans text-[11px] truncate hidden sm:block" style={{ color: c.muted }}>{active.desc}</div>
            </div>
          </div>
          <div className="sm:hidden">
            {/* mobile theme toggle is not present in the Sidebar on mobile, so add a minimal one */}
            <button
              onClick={c.toggle}
              className="devlab-font-mono text-[11px] px-2 py-1 rounded border"
              style={{ borderColor: c.border, color: c.text }}
            >
              {c.mode === "dark" ? "light" : "dark"}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden pb-20 sm:pb-0 devlab-scrollbar">
          <div key={activeTab} className="devlab-fade max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {activeTab === "learn" && <LearnTab />}
            {activeTab === "playground" && <PlaygroundTab />}
            {activeTab === "dsa" && (loaded ? <DsaTab solved={solved} setSolved={setSolved} /> : <LoadingState />)}
            {activeTab === "agents" && <AgentsTab />}
            {activeTab === "sysdesign" && <SystemDesignTab />}
          </div>
          <div className="text-center py-6 devlab-font-mono text-[11px] hidden sm:block" style={{ color: c.muted }}>
            progress saves automatically · execution sandbox: JavaScript only
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DevLab() {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage?.get("theme-mode");
        if (res?.value === "light" || res?.value === "dark") setMode(res.value);
      } catch (e) { /* no saved preference yet, keep default */ }
    })();
  }, []);

  const toggle = () => {
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      window.storage?.set("theme-mode", next).catch(() => {});
      return next;
    });
  };

  const colors = { ...THEMES[mode], mode, toggle };
  return (
    <ThemeCtx.Provider value={colors}>
      <DevLabInner />
    </ThemeCtx.Provider>
  );
}