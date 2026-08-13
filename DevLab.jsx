import React, { useState, useEffect } from "react";
import { BookOpen, Calculator, Terminal, Bot, Network } from "lucide-react";
import {
  ThemeProvider, useTheme,
  LearnTab, PlaygroundTab, DsaTab, AgentsTab, SystemDesignTab, Sidebar, LoadingState
} from "./components";

const TAB_META = [
  { id: "learn", label: "learn.md", desc: "Curated signal — what to pick up, what to put down", colorKey: "amber", colorClass: "text-amber bg-amber/10", iconColor: "text-amber", icon: BookOpen },
  { id: "playground", label: "playground.js", desc: "An interactive sandbox for functions and numbers", colorKey: "blue", colorClass: "text-blue bg-blue/10", iconColor: "text-blue", icon: Calculator },
  { id: "dsa", label: "dsa practice", desc: "Practice problems in the language you actually use", colorKey: "green", colorClass: "text-green bg-green/10", iconColor: "text-green", icon: Terminal },
  { id: "agents", label: "agents.md", desc: "Write and preview context files for AI coding agents", colorKey: "purple", colorClass: "text-purple bg-purple/10", iconColor: "text-purple", icon: Bot },
  { id: "sysdesign", label: "system-design.md", desc: "Core patterns, a capacity estimator, and curated resources", colorKey: "cyan", colorClass: "text-cyan bg-cyan/10", iconColor: "text-cyan", icon: Network },
];

function DevLabInner() {
  const { mode, toggle } = useTheme();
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

  return (
    <div className="min-h-screen bg-main font-sans flex flex-col sm:flex-row transition-colors duration-300">
      <Sidebar tabs={TAB_META} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="order-1 sm:order-2 flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 glass-header">
          <div className="flex items-center gap-2.5 min-w-0 animate-fade-in-up">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${active.colorClass}`}>
              <active.icon size={16} className={active.iconColor} />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-sm font-semibold truncate text-textMain">{active.label}</div>
              <div className="text-xs truncate hidden sm:block text-muted">{active.desc}</div>
            </div>
          </div>
          <div className="sm:hidden">
            <button
              onClick={toggle}
              className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-border text-textMain bg-raised shadow-sm active:scale-95 transition-all"
            >
              {mode === "dark" ? "light" : "dark"}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden pb-20 sm:pb-0 devlab-scrollbar relative">
          <div key={activeTab} className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in-up">
            {activeTab === "learn" && <LearnTab />}
            {activeTab === "playground" && <PlaygroundTab />}
            {activeTab === "dsa" && (loaded ? <DsaTab solved={solved} setSolved={setSolved} /> : <LoadingState />)}
            {activeTab === "agents" && <AgentsTab />}
            {activeTab === "sysdesign" && <SystemDesignTab />}
          </div>
          <div className="text-center py-6 font-mono text-[11px] hidden sm:block text-muted">
            progress saves automatically · execution sandbox: JavaScript only
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DevLab() {
  return (
    <ThemeProvider>
      <DevLabInner />
    </ThemeProvider>
  );
}