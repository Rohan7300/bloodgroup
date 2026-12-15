"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "blood-bank-theme";
const THEME_EVENT = "blood-bank-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try { return localStorage.getItem(STORAGE_KEY) === "dark"; } catch { return false; }
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function toggle() {
    try { localStorage.setItem(STORAGE_KEY, dark ? "light" : "dark"); } catch { /* storage unavailable */ }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
