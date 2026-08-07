export const THEME_STORAGE_KEY = "lushak-theme";

/**
 * Runs synchronously in <head> before hydration so the correct theme
 * class is present on first paint (no light-flash before dark mode
 * applies). Kept as a plain string since it must run outside React.
 */
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {}
})();
`;
