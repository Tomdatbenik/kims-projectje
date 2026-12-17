import type { Metadata } from "next";
import { MedicatieView } from "@/components/views/MedicatieView";

export const metadata: Metadata = { title: "Medicatie" };

export default function Page() {
  return <MedicatieView />;
}
