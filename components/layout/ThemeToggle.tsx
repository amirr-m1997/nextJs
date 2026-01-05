"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Vazirmatn } from "next/font/google";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      style={{
        padding: "10px 14px",
        borderRadius: 12,
        border: "1px solid rgb(var(--border))",
        background: "transparent",
        cursor: "pointer",
        fontFamily: "var(--font-vazir)", // 👈 وزیر
      }}
    >
{theme === "dark" ? "☀️" : "🌙"}

      
    </button>
  );
}
