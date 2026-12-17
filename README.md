# DialyseMaat

Eén app. Meer overzicht. Meer grip op je dag.

MVP van een dagelijkse begeleidingsapp voor mensen die dialyse ondergaan: voeding, vocht, gezondheid en medicatie op één plek. Gebouwd met Next.js, te gebruiken in de browser op desktop en te installeren als app (PWA) op telefoon en computer.

> **Prototype.** De voedingswaarden in `lib/catalogus.ts` zijn fictieve testwaarden. Ze zijn niet gecontroleerd door een nierdiëtist en mogen niet worden gebruikt voor echte voedingskeuzes. De app vervangt geen arts, nierdiëtist of behandelteam.

## Starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:3000.

De service worker (installeren en offline gebruik) werkt alleen in de productieversie:

```bash
npm run build
npm run start
```

## Opbouw

- `app/` – de vijf onderdelen: Vandaag (`/`), `/voeding`, `/vocht`, `/gezondheid`, `/medicatie`, plus `manifest.ts` voor de PWA.
- `components/views/` – de schermen zelf.
- `lib/store.ts` – alle gegevens; ze worden alleen op het eigen apparaat bewaard (`localStorage`). Er zijn geen accounts en er is geen cloudopslag.
- `lib/catalogus.ts` – de testcatalogus met producten.
- `public/sw.js` – de service worker die de app offline beschikbaar maakt.
- `scripts/make-icons.mjs` – maakt de app-iconen in `public/icons` opnieuw aan.
- `app/globals.css` – de huisstijl (kleuren, typografie, knoppen, kaarten).
