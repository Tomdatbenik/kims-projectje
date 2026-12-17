"use client";

import { useSyncExternalStore } from "react";

export const MOMENTEN = ["Ontbijt", "Lunch", "Avondeten", "Tussendoor"] as const;
export const DAGDELEN = ["Ochtend", "Middag", "Avond"] as const;
export type Moment = (typeof MOMENTEN)[number];
export type Dagdeel = (typeof DAGDELEN)[number];

export interface Vocht { id: string; dag: string; tijd: string; ml: number; wat: string }
export interface Eten { id: string; dag: string; naam: string; moment: Moment }
export interface Gewicht { id: string; dag: string; tijd: string; kg: number }
export interface Klacht { id: string; dag: string; tijd: string; tekst: string }
export interface Medicijn { id: string; naam: string; dosis: string; deel: Dagdeel }

export interface State {
  /** Persoonlijke vochtafspraak in ml per dag; 0 = nog niet ingevuld. */
  afspraak: number;
  vocht: Vocht[];
  dagboek: Eten[];
  gewicht: Gewicht[];
  klachten: Klacht[];
  med: Medicijn[];
  /** Per dag (JJJJ-MM-DD) de id's van de afgevinkte medicijnen. */
  ingenomen: Record<string, string[]>;
  /** Waar zolang de app nog met voorbeeldgegevens is gevuld. */
  voorbeeld: boolean;
}

const KEY = "dialysemaat-v1";

const LEEG: State = {
  afspraak: 0,
  vocht: [],
  dagboek: [],
  gewicht: [],
  klachten: [],
  med: [],
  ingenomen: {},
  voorbeeld: false,
};

const pad = (n: number) => String(n).padStart(2, "0");
const datum = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function vandaag() {
  return datum(new Date());
}

function nu() {
  const d = new Date();
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function nieuwId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Fictieve startgegevens, zodat de app bij de eerste keer openen laat zien wat hij doet. */
function voorbeeldgegevens(): State {
  const dag = vandaag();
  const gisteren = new Date();
  gisteren.setDate(gisteren.getDate() - 1);
  const med: Medicijn[] = [
    { id: "vb-m1", naam: "Fosfaatbinder (voorbeeld)", dosis: "1 tablet bij de maaltijd", deel: "Ochtend" },
    { id: "vb-m2", naam: "Bloeddrukmedicatie (voorbeeld)", dosis: "1 tablet", deel: "Ochtend" },
    { id: "vb-m3", naam: "Fosfaatbinder (voorbeeld)", dosis: "1 tablet bij de maaltijd", deel: "Middag" },
    { id: "vb-m4", naam: "Vitamine D (voorbeeld)", dosis: "1 capsule", deel: "Avond" },
  ];
  return {
    afspraak: 1000,
    vocht: [
      { id: "vb-v1", dag, tijd: "08:10", ml: 200, wat: "Thee" },
      { id: "vb-v2", dag, tijd: "08:30", ml: 150, wat: "Water bij medicatie" },
      { id: "vb-v3", dag, tijd: "12:45", ml: 250, wat: "Soep" },
    ],
    dagboek: [
      { id: "vb-e1", dag, naam: "Witbrood", moment: "Ontbijt" },
      { id: "vb-e2", dag, naam: "Ei, gekookt", moment: "Ontbijt" },
    ],
    gewicht: [
      { id: "vb-g1", dag, tijd: "07:50", kg: 72.4 },
      { id: "vb-g2", dag: datum(gisteren), tijd: "07:45", kg: 73.1 },
    ],
    klachten: [{ id: "vb-k1", dag, tijd: "09:15", tekst: "Wat moe na de dialyse van gisteren." }],
    med,
    ingenomen: { [dag]: ["vb-m1", "vb-m2"] },
    voorbeeld: true,
  };
}

let state: State | null = null;
const listeners = new Set<() => void>();

function laad(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...LEEG, ...JSON.parse(raw) };
  } catch {
    // Geen toegang tot opslag (bijvoorbeeld privévenster): werk dan alleen in het geheugen.
  }
  return voorbeeldgegevens();
}

function getSnapshot(): State {
  if (!state) state = laad();
  return state;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = laad();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function zet(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Opslaan lukt niet; de wijziging blijft staan tot de app sluit.
  }
  listeners.forEach((l) => l());
}

const wijzig = (fn: (s: State) => State) => zet(fn(getSnapshot()));

/** Alle gegevens. Tijdens het laden van de pagina is dit de lege toestand. */
export function useStore(): State {
  return useSyncExternalStore(subscribe, getSnapshot, () => LEEG);
}

const geenAbonnement = () => () => {};

/** De datum van vandaag (JJJJ-MM-DD), of "" zolang de pagina nog laadt. */
export function useVandaag(): string {
  return useSyncExternalStore(geenAbonnement, vandaag, () => "");
}

export const acties = {
  setAfspraak: (ml: number) => wijzig((s) => ({ ...s, afspraak: ml })),
  addVocht: (ml: number, wat: string) =>
    wijzig((s) => ({ ...s, vocht: [...s.vocht, { id: nieuwId(), dag: vandaag(), tijd: nu(), ml, wat }] })),
  addEten: (naam: string, moment: Moment) =>
    wijzig((s) => ({ ...s, dagboek: [...s.dagboek, { id: nieuwId(), dag: vandaag(), naam, moment }] })),
  addGewicht: (kg: number) =>
    wijzig((s) => ({ ...s, gewicht: [{ id: nieuwId(), dag: vandaag(), tijd: nu(), kg }, ...s.gewicht] })),
  addKlacht: (tekst: string) =>
    wijzig((s) => ({ ...s, klachten: [{ id: nieuwId(), dag: vandaag(), tijd: nu(), tekst }, ...s.klachten] })),
  addMed: (naam: string, dosis: string, deel: Dagdeel) =>
    wijzig((s) => ({ ...s, med: [...s.med, { id: nieuwId(), naam, dosis, deel }] })),
  toggleMed: (id: string) =>
    wijzig((s) => {
      const dag = vandaag();
      const lijst = s.ingenomen[dag] ?? [];
      const nieuw = lijst.includes(id) ? lijst.filter((x) => x !== id) : [...lijst, id];
      return { ...s, ingenomen: { ...s.ingenomen, [dag]: nieuw } };
    }),
  verwijder: (lijst: "vocht" | "dagboek" | "gewicht" | "klachten" | "med", id: string) =>
    wijzig((s) => ({ ...s, [lijst]: (s[lijst] as { id: string }[]).filter((r) => r.id !== id) })),
  /** Wist alles, ook de voorbeeldgegevens, en begint met een lege app. */
  wisAlles: () => zet({ ...LEEG }),
};

export function getal(n: number) {
  return n.toLocaleString("nl-NL");
}

export function dagLabel(dag: string, nuDag: string) {
  if (dag === nuDag) return "Vandaag";
  const d = new Date(`${dag}T12:00:00`);
  const gisteren = new Date(`${nuDag || dag}T12:00:00`);
  gisteren.setDate(gisteren.getDate() - 1);
  if (nuDag && datum(gisteren) === dag) return "Gisteren";
  return d.toLocaleDateString("nl-NL", { day: "numeric", month: "long" });
}
