import React, { useState, useEffect } from "react";
import { BookOpen, Calculator, Terminal, Bot, Network, Sun, Moon } from "lucide-react";
import {
  ThemeProvider, useTheme,
  LearnTab, PlaygroundTab, DsaTab, AgentsTab, SystemDesignTab, Sidebar, LoadingState
} from "./components";

const TAB_META = [
  { id: "learn", label: "learn.md", desc: "Notes on habits worth picking up and dropping", icon: BookOpen },
  { id: "playground", label: "playground.js", desc: "An interactive sandbox for functions and numbers", icon: Calculator },
  { id: "dsa", label: "dsa practice", desc: "Practice problems in the language you actually use", icon: Terminal },
  { id: "agents", label: "agents.md", desc: "Write and preview context files for AI coding agents", icon: Bot },
  { id: "sysdesign", label: "system-design.md", desc: "Core patterns, a capacity estimator, and curated resources", icon: Network },
];

const tabFromHash = () => {
  const h = window.location.hash.slice(1);
  return TAB_META.some((t) => t.id === h) ? h : "learn";
};

function DevLabInner() {
  const { mode, toggle } = useTheme();
  const [activeTab, setActiveTab] = useState(tabFromHash);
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

  useEffect(() => {
    const onHash = () => setActiveTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const changeTab = (id) => { window.location.hash = id; };

  const active = TAB_META.find((t) => t.id === activeTab);

  return (
    <div className="min-h-screen bg-main font-sans flex flex-col sm:flex-row ">
      <Sidebar tabs={TAB_META} activeTab={activeTab} onTabChange={changeTab} />

      <div className="order-1 sm:order-2 flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-8 h-14 bg-main border-b border-border">
          <div className="flex items-baseline gap-3 min-w-0">
            <span className="font-mono text-sm text-textMain shrink-0">{active.label}</span>
            <span className="text-sm truncate hidden sm:block text-muted">{active.desc}</span>
          </div>
          <div className="sm:hidden">
            <button
              onClick={toggle}
              aria-label="Toggle light or dark theme"
              className="w-9 h-9 rounded-md flex items-center justify-center text-muted hover:text-textMain hover:bg-raised transition-colors active:scale-[0.98]"
            >
              {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden pb-20 sm:pb-0 devlab-scrollbar relative">
          {/* all tabs stay mounted (hidden) so drafts survive switching; the animation replays when one is shown */}
          {[
            ["learn", <LearnTab />],
            ["playground", <PlaygroundTab />],
            ["dsa", loaded ? <DsaTab solved={solved} setSolved={setSolved} /> : <LoadingState />],
            ["agents", <AgentsTab />],
            ["sysdesign", <SystemDesignTab />],
          ].map(([id, el]) => (
            <div key={id} hidden={activeTab !== id} className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-12 animate-fade-in-up">
              {el}
            </div>
          ))}
          <p className="max-w-5xl mx-auto px-8 pb-8 text-sm hidden sm:block text-muted">
            Solved problems and your theme are saved in this browser. Code runs in JavaScript only.
          </p>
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