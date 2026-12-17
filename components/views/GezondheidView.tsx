"use client";

import { useState } from "react";
import { Verwijder } from "@/components/Verwijder";
import { acties, dagLabel, getal, useStore, useVandaag } from "@/lib/store";

const KLACHTEN = ["Moe", "Jeuk", "Kramp", "Misselijk", "Kortademig"];

export function GezondheidView() {
  const s = useStore();
  const dag = useVandaag();
  const [kg, setKg] = useState("");
  const [tekst, setTekst] = useState("");

  return (
    <>
      <div className="kop">
        <h1>Gezondheid</h1>
        <p>Noteer je gewicht en wat je wilt onthouden voor je behandelteam.</p>
      </div>

      <div className="raster">
        <section className="kaart">
          <h2>Gewicht</h2>
          <form
            className="rij onder"
            onSubmit={(e) => {
              e.preventDefault();
              const n = Math.round(Number(kg.replace(",", ".")) * 10) / 10;
              if (n > 0) {
                acties.addGewicht(n);
                setKg("");
              }
            }}
          >
            <label className="veld">
              Gewicht (kg)
              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]{2,3}([.,][0-9])?"
                title="Bijvoorbeeld 72,4"
                placeholder="Bijvoorbeeld 72,4"
                required
                value={kg}
                onChange={(e) => setKg(e.target.value)}
              />
            </label>
            <button className="knop">Bewaar gewicht</button>
          </form>
          <ul className="lijst">
            {s.gewicht.length === 0 && <li className="leeg">Je hebt nog geen gewicht genoteerd.</li>}
            {s.gewicht.map((g) => (
              <li key={g.id}>
                <span className="groei">
                  {dagLabel(g.dag, dag)}
                  <small>{g.tijd}</small>
                </span>
                <span className="cijfer">{getal(g.kg)} kg</span>
                <Verwijder wat={`gewicht ${getal(g.kg)} kg`} onClick={() => acties.verwijder("gewicht", g.id)} />
              </li>
            ))}
          </ul>
        </section>

        <section className="kaart">
          <h2>Klachten en bijzonderheden</h2>
          <form
            style={{ display: "contents" }}
            onSubmit={(e) => {
              e.preventDefault();
              if (tekst.trim()) {
                acties.addKlacht(tekst.trim());
                setTekst("");
              }
            }}
          >
            <div className="rij">
              {KLACHTEN.map((k) => (
                <button
                  key={k}
                  type="button"
                  className="knop tweede klein"
                  onClick={() => setTekst((t) => (t.trim() ? `${t.trim()}, ${k.toLowerCase()}` : k))}
                >
                  {k}
                </button>
              ))}
            </div>
            <label className="veld">
              Notitie
              <textarea
                maxLength={300}
                required
                placeholder="Bijvoorbeeld een vraag voor je nierdiëtist"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
              />
            </label>
            <button className="knop">Bewaar notitie</button>
          </form>
          <ul className="lijst">
            {s.klachten.map((k) => (
              <li key={k.id}>
                <span className="groei">
                  {k.tekst}
                  <small>
                    {dagLabel(k.dag, dag)} {k.tijd}
                  </small>
                </span>
                <Verwijder wat="notitie" onClick={() => acties.verwijder("klachten", k.id)} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
