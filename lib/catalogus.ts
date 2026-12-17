/**
 * Testcatalogus voor de MVP.
 *
 * LET OP: dit zijn fictieve testwaarden per 100 gram. Ze zijn niet gecontroleerd
 * door een nierdiëtist en mogen niet worden gebruikt voor echte voedingskeuzes.
 * Vervang deze lijst vóór echt gebruik door een gevalideerde, bronvermelde catalogus.
 */
export interface Product {
  naam: string;
  kalium: number; // mg
  fosfaat: number; // mg
  natrium: number; // mg
  eiwit: number; // g
}

export const CATALOGUS: Product[] = [
  { naam: "Appel", kalium: 120, fosfaat: 10, natrium: 1, eiwit: 0.3 },
  { naam: "Banaan", kalium: 360, fosfaat: 25, natrium: 1, eiwit: 1.1 },
  { naam: "Witte rijst, gekookt", kalium: 30, fosfaat: 35, natrium: 2, eiwit: 2.5 },
  { naam: "Aardappel, gekookt", kalium: 330, fosfaat: 45, natrium: 3, eiwit: 1.9 },
  { naam: "Kipfilet", kalium: 260, fosfaat: 210, natrium: 60, eiwit: 23 },
  { naam: "Volkorenbrood", kalium: 220, fosfaat: 190, natrium: 420, eiwit: 10 },
  { naam: "Witbrood", kalium: 110, fosfaat: 90, natrium: 450, eiwit: 8.5 },
  { naam: "Komkommer", kalium: 150, fosfaat: 22, natrium: 2, eiwit: 0.7 },
  { naam: "Halfvolle melk", kalium: 155, fosfaat: 95, natrium: 45, eiwit: 3.4 },
  { naam: "Ei, gekookt", kalium: 130, fosfaat: 180, natrium: 130, eiwit: 12.5 },
  { naam: "Tomaat", kalium: 240, fosfaat: 25, natrium: 5, eiwit: 0.9 },
  { naam: "Pasta, gekookt", kalium: 45, fosfaat: 55, natrium: 2, eiwit: 5 },
];

export const MAALTIJDIDEEEN = [
  { titel: "Rijst met kip en komkommer", moment: "Avondeten", tekst: "Witte rijst, gebakken kipfilet en komkommersalade." },
  { titel: "Witbrood met gekookt ei", moment: "Lunch", tekst: "Twee sneetjes witbrood met ei en een paar plakjes komkommer." },
  { titel: "Pasta met gebakken groenten", moment: "Avondeten", tekst: "Pasta met een klein beetje olie, kruiden en gebakken groenten." },
];
