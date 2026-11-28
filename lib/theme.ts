export const colorThemes = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
] as const;

export type ColorTheme = (typeof colorThemes)[number]["id"];

export const THEME_KEY = "pabc-theme";

// Runs before React hydrates so the saved theme is applied without a flash.
// First-time visitors get the theme their device is set to.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;}catch(e){}})();`;
