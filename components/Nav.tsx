"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IcoonGezondheid, IcoonMedicatie, IcoonVandaag, IcoonVocht, IcoonVoeding } from "./icons";

const ONDERDELEN = [
  { href: "/", label: "Vandaag", Icoon: IcoonVandaag },
  { href: "/voeding", label: "Voeding", Icoon: IcoonVoeding },
  { href: "/vocht", label: "Vocht", Icoon: IcoonVocht },
  { href: "/gezondheid", label: "Gezondheid", Icoon: IcoonGezondheid },
  { href: "/medicatie", label: "Medicatie", Icoon: IcoonMedicatie },
];

export function Nav() {
  const pad = usePathname();
  return (
    <nav className="nav" aria-label="Onderdelen">
      {ONDERDELEN.map(({ href, label, Icoon }) => (
        <Link key={href} href={href} aria-current={pad === href ? "page" : undefined}>
          <Icoon />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
