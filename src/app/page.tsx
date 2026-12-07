import {
  Hero,
  TrustSection,
  TrainingSection,
  ConsultancySection,
  ValuesSection,
  ExpertiseSection,
  AboutIntroduction,
  Testimonials,
  ContactSection,
} from "@/components/home-sections";
export const metadata = {
  description: "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.",
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <TrustSection />
      <TrainingSection />
      <ConsultancySection />
      <ValuesSection />
      <ExpertiseSection />
      <AboutIntroduction />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
