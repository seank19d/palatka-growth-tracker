export const THEME_KEY = "phr-theme";
export const THEME_COLORS = { light: "#f5f9f9", dark: "#0b181e" } as const;
export type Theme = keyof typeof THEME_COLORS;

/**
 * Runs in <head> before first paint, so a saved choice never flashes the other theme.
 * With no saved choice the stylesheet follows the device setting by itself.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")return;document.documentElement.setAttribute("data-theme",t);var c=${JSON.stringify(THEME_COLORS)}[t];document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",c)})}catch(e){}})()`;

function deviceTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Flip the theme. Choosing what the device already uses goes back to following the device. */
export function toggleTheme(): Theme {
  const root = document.documentElement;
  const device = deviceTheme();
  const current = (root.getAttribute("data-theme") as Theme | null) ?? device;
  const next: Theme = current === "dark" ? "light" : "dark";
  try {
    if (next === device) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, next);
  } catch {
    // Private windows can refuse storage. The switch still works for this page.
  }
  if (next === device) root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", next);
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const own: Theme = m.media.includes("dark") ? "dark" : "light";
    m.content = THEME_COLORS[next === device ? own : next];
  });
  return next;
}
