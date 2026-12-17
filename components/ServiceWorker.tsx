"use client";

import { useEffect } from "react";

/**
 * Registreert de service worker (public/sw.js) zodat de app te installeren is
 * en ook zonder internet opent. Alleen in productie: tijdens ontwikkelen zou
 * de cache verouderde bestanden tonen.
 */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => {
        // Bestanden die al geladen waren voordat de service worker actief werd
        // (zoals lettertypen) alsnog laten opslaan.
        const urls = performance
          .getEntriesByType("resource")
          .map((e) => e.name)
          .filter((u) => u.startsWith(location.origin + "/_next/static/"));
        reg.active?.postMessage({ type: "cache", urls });
      })
      .catch(() => {
        // Zonder service worker werkt de app gewoon, alleen niet offline.
      });
  }, []);
  return null;
}
