// Freischaltung des Kurationsmodus: nur auf localhost UND wenn der Dev-Server (scripts/dev-server.mjs)
// seine Schnittstelle /__kuration/ bereitstellt. Auf GitHub Pages ist beides nie erfüllt – dort wird der
// Editor-Code gar nicht erst geladen und es gibt keine Schreibfunktion.

let statusPromise = null;

export const isLocalHost = () => ["localhost", "127.0.0.1"].includes(location.hostname);

/** Status des Dev-Servers oder null. */
export function kurationStatus() {
  if (!isLocalHost()) return Promise.resolve(null);
  return (statusPromise ??= fetch("/__kuration/status", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null));
}

export const modeOn = () => {
  try {
    return sessionStorage.getItem("ssl.kuration") === "1";
  } catch {
    return false;
  }
};
export const setMode = (on) => {
  try {
    sessionStorage.setItem("ssl.kuration", on ? "1" : "0");
  } catch {}
};

/** Kanonische lokale Arbeitsansicht für eine Abschnittszuordnung. */
export const curationPageHash = (page, sectionId) => {
  const query = new URLSearchParams({ s: String(sectionId), kuration: "1" });
  return `#page/${encodeURIComponent(page)}?${query}`;
};
