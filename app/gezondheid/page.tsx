import type { Metadata } from "next";
import { GezondheidView } from "@/components/views/GezondheidView";

export const metadata: Metadata = { title: "Gezondheid" };

export default function Page() {
  return <GezondheidView />;
}
