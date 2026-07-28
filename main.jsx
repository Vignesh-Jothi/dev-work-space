import React from "react";
import { createRoot } from "react-dom/client";
import DevLab from "./DevLab.jsx";
import "./index.css";

window.storage = {
  get: async (key) => {
    const value = localStorage.getItem(key);
    return value != null ? { value } : null;
  },
  set: async (key, value) => localStorage.setItem(key, value),
};

createRoot(document.getElementById("root")).render(<DevLab />);
