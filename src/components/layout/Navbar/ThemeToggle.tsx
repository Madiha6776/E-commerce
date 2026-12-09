"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
      aria-label="Toggle dark mode"
    >
      <Moon size={20} className="dark:hidden" />
      <Sun size={20} className="hidden text-yellow-400 dark:block" />
    </button>
  );
}