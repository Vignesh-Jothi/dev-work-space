import { createContext, useContext, useEffect, useState } from "react";

export const ThemeCtx = createContext({ mode: "dark", toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage?.get("theme-mode");
        if (res?.value === "light" || res?.value === "dark") {
          setMode(res.value);
        } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
          setMode("light");
        }
      } catch (e) {
        // Fallback to media query if no saved preference
        if (window.matchMedia('(prefers-color-scheme: light)').matches) {
          setMode("light");
        }
      }
    })();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [mode]);

  const toggle = () => {
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      window.storage?.set("theme-mode", next).catch(() => {});
      return next;
    });
  };

  return (
    <ThemeCtx.Provider value={{ mode, toggle }}>
      {children}
    </ThemeCtx.Provider>
  );
}

// Deprecated in favor of Tailwind classes, keeping empty string for compatibility if used directly
export const FONT_STYLE = "";

// Deprecated, use glass-panel utility class
export function panelStyle() {
  return {};
}
