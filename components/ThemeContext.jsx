import { createContext, useContext } from "react";

export const THEMES = {
  dark: {
    bg: "#0D1117", panel: "#161B22", raised: "#1C2333", border: "#30363D",
    text: "#E6EDF3", muted: "#8B949E",
    amber: "#E3B341", blue: "#58A6FF", green: "#3FB950", red: "#F85149", purple: "#BC8CFF", cyan: "#39C5CF",
  },
  light: {
    bg: "#F6F8FA", panel: "#FFFFFF", raised: "#EEF1F4", border: "#D0D7DE",
    text: "#1F2328", muted: "#57606A",
    amber: "#9A6700", blue: "#0969DA", green: "#1A7F37", red: "#CF222E", purple: "#8250DF", cyan: "#1B7C83",
  },
};

export const ThemeCtx = createContext(THEMES.dark);
export const useTheme = () => useContext(ThemeCtx);

export function panelStyle(c) {
  return {
    borderColor: c.border,
    background: c.panel,
    boxShadow: c.mode === "dark" ? "0 1px 3px rgba(0,0,0,0.35)" : "0 1px 3px rgba(15,23,42,0.06)",
  };
}

export const FONT_STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Sora:wght@400;500;600;700;800&display=swap');
.devlab-font-mono { font-family: 'Fira Code', ui-monospace, monospace; }
.devlab-font-sans { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
.devlab-fade { animation: devlabFade 0.22s ease; }
@keyframes devlabFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
.devlab-card-hover { transition: transform 0.15s ease, box-shadow 0.15s ease; }
.devlab-card-hover:hover { transform: translateY(-2px); }
.devlab-input:focus, .devlab-btn:focus-visible, .devlab-nav-btn:focus-visible {
  outline: 2px solid #58A6FF88; outline-offset: 2px;
}
.devlab-nav-btn { transition: transform 0.12s ease, background-color 0.15s ease, color 0.15s ease; }
.devlab-nav-btn:hover { transform: scale(1.08); }
.devlab-nav-btn:active { transform: scale(0.94); }
.devlab-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
.devlab-scrollbar::-webkit-scrollbar-thumb { background: #8B949E55; border-radius: 8px; }
`;
