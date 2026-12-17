import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DialyseMaat",
    short_name: "DialyseMaat",
    description: "Eén app. Meer overzicht. Meer grip op je dag.",
    lang: "nl",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#e8f4f1",
    theme_color: "#ffffff",
    categories: ["health", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Vocht toevoegen", url: "/vocht" },
      { name: "Eetdagboek", url: "/voeding" },
      { name: "Medicatie afvinken", url: "/medicatie" },
    ],
  };
}
