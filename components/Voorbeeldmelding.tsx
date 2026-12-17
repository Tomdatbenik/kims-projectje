"use client";

import { useState } from "react";
import { acties, useStore } from "@/lib/store";

/** Maakt duidelijk dat de app met voorbeeldgegevens is gevuld en laat je leeg beginnen. */
export function Voorbeeldmelding() {
  const { voorbeeld } = useStore();
  const [vraag, setVraag] = useState(false);
  if (!voorbeeld) return null;
  return (
    <div className="melding" role="note">
      <p>
        <strong>Je ziet voorbeeldgegevens.</strong> Ze zijn verzonnen en geen persoonlijk advies.
      </p>
      {vraag ? (
        <div className="rij">
          <span>Alle voorbeelden wissen?</span>
          <button className="knop klein" onClick={() => acties.wisAlles()}>
            Ja, wis alles
          </button>
          <button className="knop tweede klein" onClick={() => setVraag(false)}>
            Nee, laat staan
          </button>
        </div>
      ) : (
        <button className="knop tweede klein" onClick={() => setVraag(true)}>
          Begin met een lege app
        </button>
      )}
    </div>
  );
}
