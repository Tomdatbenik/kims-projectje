import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { ServiceWorker } from "@/components/ServiceWorker";
import { Voorbeeldmelding } from "@/components/Voorbeeldmelding";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "DialyseMaat", template: "%s · DialyseMaat" },
  description: "Eén app. Meer overzicht. Meer grip op je dag.",
  applicationName: "DialyseMaat",
  appleWebApp: { capable: true, title: "DialyseMaat", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={inter.variable}>
      <body>
        <div className="shell">
          <header className="zij">
            <Link href="/" className="merk">
              <Logo />
              DialyseMaat
            </Link>
            <Nav />
          </header>
          <main className="inhoud">
            <Voorbeeldmelding />
            {children}
            <p className="voet">
              DialyseMaat is een hulpmiddel voor overzicht. De app vervangt geen arts, nierdiëtist of behandelteam.
              Je gegevens blijven op dit apparaat.
            </p>
          </main>
        </div>
        <ServiceWorker />
      </body>
    </html>
  );
}
