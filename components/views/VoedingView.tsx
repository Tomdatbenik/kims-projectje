"use client";

import { useState } from "react";
import { Verwijder } from "@/components/Verwijder";
import { CATALOGUS, MAALTIJDIDEEEN } from "@/lib/catalogus";
import { acties, getal, MOMENTEN, type Moment, useStore, useVandaag } from "@/lib/store";

export function VoedingView() {
  const s = useStore();
  const dag = useVandaag();
  const [zoek, setZoek] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [moment, setMoment] = useState<Moment>("Ontbijt");
  const [toegevoegd, setToegevoegd] = useState("");

  const q = zoek.trim().toLowerCase();
  const gevonden = CATALOGUS.filter((p) => p.naam.toLowerCase().includes(q));
  const dagboek = s.dagboek.filter((e) => e.dag === dag);

  return (
    <>
      <div className="kop">
        <h1>Voeding</h1>
        <p>Zoek een product, bekijk de waarden en houd je eetdagboek bij.</p>
      </div>

      <div className="raster">
        <section className="kaart">
          <h2>Product zoeken</h2>
          <label className="veld">
            Zoek een product
            <input
              type="search"
              value={zoek}
              onChange={(e) => setZoek(e.target.value)}
              placeholder="Bijvoorbeeld rijst"
            />
          </label>
          <p className="test">Testwaarden per 100 gram. Nog niet gecontroleerd door een nierdiëtist.</p>
          <ul className="lijst">
            {gevonden.length === 0 && (
              <li className="leeg">Geen product gevonden. De testcatalogus heeft {CATALOGUS.length} producten.</li>
            )}
            {gevonden.map((p) => {
              const isOpen = open === p.naam;
              return (
                <li key={p.naam} className="product">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.naam)}>
                    <span>{p.naam}</span>
                    <span className="hulp">{isOpen ? "Sluiten" : "Bekijken"}</span>
                  </button>
                  {isOpen && (
                    <>
                      <div className="waarden">
                        <div>
                          <b>{p.kalium}</b>kalium mg
                        </div>
                        <div>
                          <b>{p.fosfaat}</b>fosfaat mg
                        </div>
                        <div>
                          <b>{p.natrium}</b>natrium mg
                        </div>
                        <div>
                          <b>{getal(p.eiwit)}</b>eiwit g
                        </div>
                      </div>
                      <form
                        className="rij onder"
                        onSubmit={(e) => {
                          e.preventDefault();
                          acties.addEten(p.naam, moment);
                          setToegevoegd(`${p.naam} staat in je eetdagboek.`);
                          setOpen(null);
                        }}
                      >
                        <label className="veld">
                          Eetmoment
                          <select value={moment} onChange={(e) => setMoment(e.target.value as Moment)}>
                            {MOMENTEN.map((m) => (
                              <option key={m}>{m}</option>
                            ))}
                          </select>
                        </label>
                        <button className="knop">Zet in dagboek</button>
                      </form>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="kaart">
          <h2>Eetdagboek van vandaag</h2>
          <p className="hulp" role="status">
            {toegevoegd}
          </p>
          {dagboek.length === 0 ? (
            <p className="leeg">Nog niets genoteerd. Zoek een product en zet het in je dagboek.</p>
          ) : (
            MOMENTEN.map((m) => {
              const items = dagboek.filter((e) => e.moment === m);
              if (items.length === 0) return null;
              return (
                <div key={m}>
                  <p className="hulp">{m}</p>
                  <ul className="lijst">
                    {items.map((e) => (
                      <li key={e.id}>
                        <span className="groei">{e.naam}</span>
                        <Verwijder wat={e.naam} onClick={() => acties.verwijder("dagboek", e.id)} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </section>

        <section className="kaart">
          <h2>Maaltijdinspiratie</h2>
          <ul className="lijst">
            {MAALTIJDIDEEEN.map((i) => (
              <li key={i.titel}>
                <span className="groei">
                  <strong>{i.titel}</strong>
                  <small>{i.moment}</small>
                  {i.tekst}
                </span>
              </li>
            ))}
          </ul>
          <p className="test">Dit zijn voorbeelden. Bespreek met je nierdiëtist wat bij jou past.</p>
        </section>
      </div>
    </>
  );
}
