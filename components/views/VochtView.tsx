"use client";

import { useState } from "react";
import { Verwijder } from "@/components/Verwijder";
import { acties, getal, useStore, useVandaag } from "@/lib/store";

const SNEL = [
  { naam: "Glas", ml: 150 },
  { naam: "Kopje", ml: 200 },
  { naam: "Mok", ml: 250 },
];

export function VochtView() {
  const s = useStore();
  const dag = useVandaag();
  const [ml, setMl] = useState("");
  const [wat, setWat] = useState("");
  const [afspraak, setAfspraak] = useState<string | null>(null);

  const vandaag = s.vocht.filter((v) => v.dag === dag);
  const totaal = vandaag.reduce((t, v) => t + v.ml, 0);

  return (
    <>
      <div className="kop">
        <h1>Vocht</h1>
        <p>Noteer wat je drinkt en bekijk je vochtregistraties.</p>
      </div>

      <div className="raster">
        <section className="kaart">
          <h2>Vandaag</h2>
          <p className="cijfer" style={{ fontSize: "1.75rem", color: "var(--teal)" }}>
            {getal(totaal)} ml
          </p>
          {s.afspraak > 0 && (
            <>
              <div className="balk" aria-hidden="true">
                <i style={{ width: `${Math.min(100, (totaal / s.afspraak) * 100)}%` }} />
              </div>
              <p className="hulp">Jouw vochtafspraak is {getal(s.afspraak)} ml per dag.</p>
            </>
          )}
          <form
            className="rij onder"
            onSubmit={(e) => {
              e.preventDefault();
              const n = Math.round(Number(afspraak));
              if (n >= 0) acties.setAfspraak(n);
              setAfspraak(null);
            }}
          >
            <label className="veld">
              Jouw vochtafspraak (ml per dag)
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={5000}
                value={afspraak ?? (s.afspraak || "")}
                onChange={(e) => setAfspraak(e.target.value)}
              />
              <span className="hulp">Vul in wat je met je behandelteam hebt afgesproken.</span>
            </label>
            <button className="knop tweede" disabled={afspraak === null}>
              Bewaar
            </button>
          </form>
        </section>

        <form
          className="kaart"
          onSubmit={(e) => {
            e.preventDefault();
            const n = Math.round(Number(ml));
            if (n > 0) {
              acties.addVocht(n, wat.trim());
              setMl("");
              setWat("");
            }
          }}
        >
          <h2>Vocht toevoegen</h2>
          <div className="rij">
            {SNEL.map((k) => (
              <button
                key={k.naam}
                type="button"
                className="knop tweede klein"
                onClick={() => {
                  setMl(String(k.ml));
                  if (!wat) setWat(k.naam);
                }}
              >
                {k.naam} {k.ml} ml
              </button>
            ))}
          </div>
          <label className="veld">
            Hoeveelheid (ml)
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={2000}
              required
              value={ml}
              onChange={(e) => setMl(e.target.value)}
            />
          </label>
          <label className="veld">
            Omschrijving
            <input
              type="text"
              maxLength={60}
              placeholder="Bijvoorbeeld thee"
              value={wat}
              onChange={(e) => setWat(e.target.value)}
            />
          </label>
          <button className="knop">Vocht toevoegen</button>
        </form>

        <section className="kaart">
          <h2>Registraties van vandaag</h2>
          <ul className="lijst">
            {vandaag.length === 0 && <li className="leeg">Je hebt vandaag nog geen vocht genoteerd.</li>}
            {vandaag.map((v) => (
              <li key={v.id}>
                <span className="groei">
                  {v.wat || "Drinken"}
                  <small>{v.tijd}</small>
                </span>
                <span className="cijfer">{getal(v.ml)} ml</span>
                <Verwijder wat={`${v.wat || "drinken"}, ${v.ml} ml`} onClick={() => acties.verwijder("vocht", v.id)} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
