import Image from "next/image";
import { CarolineProfile, TrustSection, ValuesSection } from "@/components/home-sections";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/about-us", "About Us",
  "Meet the team behind Paediatric Training Solutions and learn about our nurse-led training, competency assessment and clinical consultancy across the UK.",
);

const audiences = [
  "NHS and independent healthcare services",
  "Schools, colleges and special educational needs settings",
  "Local authorities and care providers",
  "Charities and third-sector organisations",
  "Foster carers and fostering agencies",
  "Community teams and personal assistants",
];

export default function About() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className={`container ${styles.split}`}>
          <div>
            <Eyebrow>About Us</Eyebrow>
            <h1>Paediatric <em>Training Solutions</em></h1>
            <p>We provide nurse-led clinical training, competency assessment and consultancy for children’s and adults’ services across the UK.</p>
            <p>Caroline McKnight founded the company to help healthcare, education and social care teams support children and young people with complex health needs safely and confidently.</p>
          </div>
          <div className={styles.photo}>
            <Image src="/assets/photography/scottish-paramedic-training.webp" alt="Scottish ambulance staff beside a mannequin in a clinical simulation room" fill sizes="(max-width: 767px) 90vw, 45vw" />
            <a className={styles.photoCredit} href="/image-credits.txt">Photo credit</a>
          </div>
        </div>
      </section>
      <TrustSection />
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <Reveal>
            <Eyebrow>Our purpose</Eyebrow>
            <h2>Safer care through <em>clinical education</em></h2>
            <p>Our mission is to give teams the clinical knowledge and practical skills to care safely and confidently. We want children and young people with complex health needs to receive high-quality care wherever they are supported.</p>
          </Reveal>
          <div className={styles.panel}>
            <h3>Who we work with</h3>
            <ul className={styles.audiences}>{audiences.map((audience) => <li key={audience}>{audience}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Eyebrow>Our services</Eyebrow>
          <h2>Training, assessment <em>and consultancy</em></h2>
          <div className={styles.cards}>
            <article><h3>Nurse-led clinical training</h3><p>Experienced registered nurses deliver training tailored to the setting, team and people they support. Face-to-face, online and out-of-hours options are available.</p><TextLink href="/training">Explore training courses</TextLink></article>
            <article><h3>Competency assessment</h3><p>Practical demonstrations, skills assessment and documented competency sign-off where appropriate.</p><TextLink href="/contact">Ask about competency assessment</TextLink></article>
            <article><h3>Clinical consultancy</h3><p>Practical support for managers and clinical leads with governance, quality assurance, CQC preparation and service development.</p><TextLink href="/clinical-consultancy">Explore clinical consultancy</TextLink></article>
          </div>
        </div>
      </section>
      <ValuesSection />
      <CarolineProfile />
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <h2>Discuss your <em>requirements</em></h2>
          <div><ButtonLink href="/contact">Contact Us</ButtonLink></div>
        </div>
      </section>
    </main>
  );
}
