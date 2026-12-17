import type { SVGProps } from "react";

/** Lijniconen in één stijl: afgeronde vormen, lijndikte 1.8. */
function Icoon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export const IcoonVandaag = () => (
  <Icoon>
    <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
  </Icoon>
);

export const IcoonVoeding = () => (
  <Icoon>
    <path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-2 2-3 4.5-3 8h3zM17 11v10" />
  </Icoon>
);

export const IcoonVocht = () => (
  <Icoon>
    <path d="M12 3c3.5 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.500 2.500-6.500 6-11z" />
  </Icoon>
);

export const IcoonGezondheid = () => (
  <Icoon>
    <path d="M12 20s-7.5-4.5-7.5-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z" />
  </Icoon>
);

export const IcoonMedicatie = () => (
  <Icoon>
    <rect x="3" y="8.500" width="18" height="7" rx="3.500" transform="rotate(-40 12 12)" />
    <path d="M9.300 8.800l5.400 6.400" />
  </Icoon>
);

export const IcoonNotitie = () => (
  <Icoon>
    <path d="M6 4h9l4 4v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 12h6M9 16h4" />
  </Icoon>
);

/** Beeldmerk: hart met koraalstip op een mintkleurige cirkel. */
export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#e8f4f1" />
      <path
        d="M24 36C24 36 13 27.500 13 20.500A5.500 5.500 0 0 1 24 18.500 5.500 5.500 0 0 1 35 20.500C35 27.500 24 36 24 36Z"
        fill="#146c68"
      />
      <circle cx="24" cy="23" r="2.800" fill="#e99a72" />
    </svg>
  );
}
