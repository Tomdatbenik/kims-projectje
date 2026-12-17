// Maakt de app-iconen in public/icons uit het beeldmerk. Draaien met: node scripts/make-icons.mjs
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const HART =
  '<path d="M24 36C24 36 13 27.500 13 20.500A5.500 5.500 0 0 1 24 18.500 5.500 5.500 0 0 1 35 20.500C35 27.500 24 36 24 36Z" fill="#146c68"/><circle cx="24" cy="23" r="2.800" fill="#e99a72"/>';

// Rond voor de browsertab, vierkant en volledig gevuld voor app-iconen.
const rond = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#e8f4f1"/>${HART}</svg>`;
const vierkant = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#e8f4f1"/>${HART}</svg>`;
// Maskable: het hart iets kleiner, zodat het binnen de veilige zone blijft.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#e8f4f1"/><g transform="translate(24 24) scale(0.85) translate(-24 -26)">${HART}</g></svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 48) }).resize(size, size).png().toBuffer();

await mkdir("public/icons", { recursive: true });
await writeFile("public/icons/icon.svg", rond);
await writeFile("public/icons/icon-192.png", await png(vierkant, 192));
await writeFile("public/icons/icon-512.png", await png(vierkant, 512));
await writeFile("public/icons/icon-maskable-512.png", await png(maskable, 512));
await writeFile("public/icons/apple-touch-icon.png", await png(vierkant, 180));
console.log("Iconen gemaakt in public/icons");
