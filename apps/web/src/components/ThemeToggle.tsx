"use client";
import { useEffect, useState } from "react";
import { Moon } from "./icons";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try { setDark(document.documentElement.classList.contains("dark")); } catch {}
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="تبديل الوضع الليلي" aria-pressed={dark}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white hover:bg-white/10">
      <Moon size={18} />
    </button>
  );
}

/** Inline script to apply the saved theme before paint (no flash). */
export const themeScript = `try{if(localStorage.getItem('theme')==='dark'||(!localStorage.getItem('theme')&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;
