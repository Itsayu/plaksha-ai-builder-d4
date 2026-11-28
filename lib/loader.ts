// Plain values shared by the server layout and the client loader (no React here, so both can import it).

// The intro loader shows once per browser session. This script runs in <head> before the page paints,
// so on later page loads the loader is hidden straight away instead of flashing. It's also skipped for
// anyone who prefers reduced motion.
export const LOADER_KEY = "pabc-intro-seen";
export const loaderInitScript = `(function(){try{if(sessionStorage.getItem("${LOADER_KEY}")||window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.skipLoader="1";}catch(e){}})();`;
