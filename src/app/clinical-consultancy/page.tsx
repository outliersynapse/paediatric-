import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { consultancyDescription } from "@/data/content";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/clinical-consultancy", "Clinical Consultancy",
  "Nurse-led consultancy for UK adult and children’s services, covering clinical governance, CQC readiness, quality assurance and workforce development.",
);

const services = [
  ["CQC preparation and registration", "Support with registration, inspection preparation and mock inspections for adult and children’s service providers."],
  ["Clinical governance and quality assurance", "Governance frameworks, quality assurance and service reviews for complex care providers."],
  ["Policies and procedures", "Develop clinical policies, procedures and risk assessments tailored to your service."],
  ["Service improvement and turnaround", "Improvement planning and implementation support for services rated Requires Improvement or Inadequate."],
  ["Children’s and adult complex care", "Support with developing complex care services and improving the safety and quality of care."],
  ["Interim clinical leadership", "Interim management, mentoring and leadership support for services in transition."],
  ["Clinical audits and risk assessment", "Clinical audits, risk reviews and Regulation 44 independent visits for Ofsted-registered children’s homes where eligibility requirements are met."],
  ["Workforce competency and supervision", "Staff training, workforce competency assessments and professional supervision."],
];

export default function ClinicalConsultancy() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className={`container ${styles.split}`}>
          <div>
            <Eyebrow>Supporting UK care services</Eyebrow>
            <h1>Clinical <em>Consultancy</em></h1>
            <p>{consultancyDescription}</p>
            <ButtonLink href="/contact">Enquire About Consultancy</ButtonLink>
          </div>
          <div className={styles.photo}>
            <Image src="/assets/photography/uk-care-team.webp" alt="A discussion with health service staff in a UK hospital" fill sizes="(max-width: 767px) 90vw, 45vw" />
            <a className={styles.photoCredit} href="/image-credits.txt">Photo credit</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal><h2>How we <em>can help</em></h2></Reveal>
          <div className={styles.cards}>
            {services.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <div>
            <Eyebrow>Clinical leadership</Eyebrow>
            <h2>Led by <em>Caroline McKnight</em></h2>
            <p>Caroline draws on senior NHS and independent-sector experience as a Matron, Clinical Director and Registered Manager. She is individually accredited by C-CAF as a care consultant.</p>
          </div>
          <div><ButtonLink href="/about-us">Learn More About Us</ButtonLink></div>
        </div>
      </section>
    </main>
  );
}
