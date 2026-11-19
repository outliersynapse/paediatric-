import {
  Hero,
  TrustSection,
  TrainingSection,
  ConsultancySection,
  ValuesSection,
  ExpertiseSection,
  CarolineProfile,
  Testimonials,
  ContactSection,
} from "@/components/home-sections";
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <TrustSection />
      <TrainingSection />
      <ConsultancySection />
      <ValuesSection />
      <ExpertiseSection />
      <CarolineProfile />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
