import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "@/lib/theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      onClick={() => toggleTheme()}
    >
      <Moon className="theme-when-light" aria-hidden />
      <Sun className="theme-when-dark" aria-hidden />
    </button>
  );
}
