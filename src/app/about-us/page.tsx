import type { Metadata } from "next";
import {
  CarolineProfile,
  TrustSection,
  ValuesSection,
} from "@/components/home-sections";
export const metadata: Metadata = { title: "About Us" };
export default function About() {
  return (
    <main id="main-content">
      <CarolineProfile full />
      <TrustSection />
      <ValuesSection />
    </main>
  );
}
