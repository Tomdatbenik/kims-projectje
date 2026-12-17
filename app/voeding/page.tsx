import type { Metadata } from "next";
import { VoedingView } from "@/components/views/VoedingView";

export const metadata: Metadata = { title: "Voeding" };

export default function Page() {
  return <VoedingView />;
}
