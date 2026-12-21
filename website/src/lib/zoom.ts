export const ZOOM_MIN = 70;
export const ZOOM_MAX = 160;
export const ZOOM_STEP = 10;
export const ZOOM_DEFAULT = 100;
export const ZOOM_KEY = "zoom";

export const stepZoom = (zoom: number, dir: 1 | -1) =>
  Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom + dir * ZOOM_STEP));

/** A saved value is used only if it is a whole step inside the limits. */
export function parseZoom(raw: unknown): number | undefined {
  const n = typeof raw === "string" && raw.trim() !== "" ? Number(raw.replace(/%$/, "")) : NaN;
  return Number.isInteger(n) && n >= ZOOM_MIN && n <= ZOOM_MAX && n % ZOOM_STEP === 0 ? n : undefined;
}

/** Runs before first paint (own <Script>); must stay in sync with parseZoom. */
export const zoomScript = `try{var z=Number(localStorage.getItem(${JSON.stringify(ZOOM_KEY)}));if(Number.isInteger(z)&&z>=${ZOOM_MIN}&&z<=${ZOOM_MAX}&&z%${ZOOM_STEP}===0)document.documentElement.style.setProperty("--zoom",z+"%")}catch(e){}`;

// External store: the --zoom variable on <html> is the source of truth.
const listeners = new Set<() => void>();

export function subscribeZoom(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const getZoom = () =>
  parseZoom(document.documentElement.style.getPropertyValue("--zoom")) ?? ZOOM_DEFAULT;

export const getServerZoom = () => ZOOM_DEFAULT;

export function setZoom(zoom: number) {
  document.documentElement.style.setProperty("--zoom", `${zoom}%`);
  try {
    if (zoom === ZOOM_DEFAULT) localStorage.removeItem(ZOOM_KEY);
    else localStorage.setItem(ZOOM_KEY, String(zoom));
  } catch {
    // storage blocked: zoom still works for this page view
  }
  listeners.forEach((l) => l());
}
