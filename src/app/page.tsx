import { ClinicalCredibility, ConsultancyOverview, Hero, MeetCaroline, TrainingOverview, WhoWeSupport } from "@/components/home-editorial";
import { Testimonials, ContactSection } from "@/components/home-sections";
export const metadata = {
  description: "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.",
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <ClinicalCredibility />
      <TrainingOverview />
      <ConsultancyOverview />
      <WhoWeSupport />
      <MeetCaroline />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
