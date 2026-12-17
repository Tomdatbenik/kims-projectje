"use client";

import Link from "next/link";
import { IcoonGezondheid, IcoonMedicatie, IcoonNotitie, IcoonVocht, IcoonVoeding } from "@/components/icons";
import { getal, useStore, useVandaag } from "@/lib/store";

export function VandaagView() {
  const s = useStore();
  const dag = useVandaag();

  const vocht = s.vocht.filter((v) => v.dag === dag).reduce((t, v) => t + v.ml, 0);
  const eten = s.dagboek.filter((e) => e.dag === dag).length;
  const ingenomen = (s.ingenomen[dag] ?? []).filter((id) => s.med.some((m) => m.id === id)).length;
  const gewicht = s.gewicht[0];
  const notities = s.klachten.filter((k) => k.dag === dag).length;

  const datum = dag
    ? new Date(`${dag}T12:00:00`).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })
    : "";

  return (
    <>
      <div className="held">
        <p>{datum}</p>
        <h1>Jouw dag in één overzicht</h1>
      </div>

      <div className="raster">
        <Link href="/vocht" className="tegel breed">
          <IcoonVocht />
          <span className="naam">Vocht vandaag</span>
          <b>{getal(vocht)} ml</b>
          {s.afspraak > 0 ? (
            <>
              <div className="balk" aria-hidden="true">
                <i style={{ width: `${Math.min(100, (vocht / s.afspraak) * 100)}%` }} />
              </div>
              <span className="hulp">Jouw vochtafspraak is {getal(s.afspraak)} ml per dag.</span>
            </>
          ) : (
            <span className="hulp">Je kunt je vochtafspraak invullen bij Vocht.</span>
          )}
        </Link>

        <Link href="/voeding" className="tegel">
          <IcoonVoeding />
          <span className="naam">Voeding</span>
          <b>{eten}</b>
          <span className="hulp">{eten === 1 ? "product" : "producten"} in je eetdagboek van vandaag</span>
        </Link>

        <Link href="/medicatie" className="tegel">
          <IcoonMedicatie />
          <span className="naam">Medicatie</span>
          <b>
            {ingenomen} van {s.med.length}
          </b>
          <span className="hulp">vandaag afgevinkt</span>
        </Link>

        <Link href="/gezondheid" className="tegel">
          <IcoonGezondheid />
          <span className="naam">Gewicht</span>
          <b>{gewicht ? `${getal(gewicht.kg)} kg` : "–"}</b>
          <span className="hulp">{gewicht ? "laatst genoteerd" : "nog niet genoteerd"}</span>
        </Link>

        <Link href="/gezondheid" className="tegel">
          <IcoonNotitie />
          <span className="naam">Klachten</span>
          <b>{notities}</b>
          <span className="hulp">{notities === 1 ? "notitie" : "notities"} van vandaag</span>
        </Link>
      </div>
    </>
  );
}
