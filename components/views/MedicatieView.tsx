"use client";

import { useState } from "react";
import { Verwijder } from "@/components/Verwijder";
import { acties, DAGDELEN, type Dagdeel, useStore, useVandaag } from "@/lib/store";

export function MedicatieView() {
  const s = useStore();
  const dag = useVandaag();
  const [naam, setNaam] = useState("");
  const [dosis, setDosis] = useState("");
  const [deel, setDeel] = useState<Dagdeel>("Ochtend");

  const ingenomen = s.ingenomen[dag] ?? [];
  const aantal = s.med.filter((m) => ingenomen.includes(m.id)).length;

  return (
    <>
      <div className="kop">
        <h1>Medicatie</h1>
        <p>
          {s.med.length === 0
            ? "Zet je medicijnen in de lijst en vink af wat je hebt ingenomen."
            : `Je hebt vandaag ${aantal} van ${s.med.length} afgevinkt.`}
        </p>
      </div>

      <div className="raster">
        {DAGDELEN.map((d) => {
          const items = s.med.filter((m) => m.deel === d);
          if (items.length === 0) return null;
          return (
            <section className="kaart" key={d}>
              <h2>{d}</h2>
              <ul className="lijst">
                {items.map((m) => {
                  const ok = ingenomen.includes(m.id);
                  return (
                    <li key={m.id}>
                      <input
                        type="checkbox"
                        className="vink"
                        id={`med-${m.id}`}
                        checked={ok}
                        onChange={() => acties.toggleMed(m.id)}
                      />
                      <label className={ok ? "groei klaar" : "groei"} htmlFor={`med-${m.id}`}>
                        {m.naam}
                        <small>{m.dosis}</small>
                      </label>
                      <Verwijder wat={m.naam} onClick={() => acties.verwijder("med", m.id)} />
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <form
          className="kaart"
          onSubmit={(e) => {
            e.preventDefault();
            if (naam.trim()) {
              acties.addMed(naam.trim(), dosis.trim(), deel);
              setNaam("");
              setDosis("");
            }
          }}
        >
          <h2>Medicijn toevoegen</h2>
          <label className="veld">
            Naam
            <input type="text" maxLength={50} required value={naam} onChange={(e) => setNaam(e.target.value)} />
          </label>
          <label className="veld">
            Dosering
            <input
              type="text"
              maxLength={40}
              placeholder="Bijvoorbeeld 1 tablet"
              value={dosis}
              onChange={(e) => setDosis(e.target.value)}
            />
          </label>
          <label className="veld">
            Moment van de dag
            <select value={deel} onChange={(e) => setDeel(e.target.value as Dagdeel)}>
              {DAGDELEN.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <button className="knop">Medicijn toevoegen</button>
          <p className="hulp">Neem je medicijnen zoals je arts of apotheek heeft voorgeschreven.</p>
        </form>
      </div>
    </>
  );
}
