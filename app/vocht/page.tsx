import type { Metadata } from "next";
import { VochtView } from "@/components/views/VochtView";

export const metadata: Metadata = { title: "Vocht" };

export default function Page() {
  return <VochtView />;
}
