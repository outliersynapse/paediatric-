import Image from "next/image";
import { trainingCategories } from "@/data/training-categories";
import { ServiceCarousel, type ServiceItem } from "./service-carousel";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";
import { ButtonLink, Eyebrow, TextLink } from "./ui";
import styles from "./home-editorial.module.css";
import masthead from "./masthead.module.css";

export function Hero() {
  return (
    <section className={styles.hero + " " + masthead.surface} aria-labelledby="hero-heading">
      <div className={`container ${styles.feature}`}>
        <Reveal className={styles.heroIntro}>
          <Eyebrow>Specialist nurse-led expertise</Eyebrow>
          <h1 id="hero-heading">Specialist clinical training &amp; healthcare consultancy</h1>
          <p>Practical clinical education, competency assessment and consultancy for children’s and adults’ services across the UK.</p>
          <div className={styles.actions}>
            <ButtonLink href="/training">Explore Training</ButtonLink>
            <ButtonLink href="/clinical-consultancy" secondary>Explore Consultancy</ButtonLink>
          </div>
        </Reveal>
        <div className={styles.credibilityStrip}>
          <div className={styles.stripExperience}><strong>28+</strong> <span>years in nursing and clinical leadership</span></div>
          <Link href="/about-us#caroline" className={styles.stripLink}>Meet Caroline McKnight <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <ServiceCarousel items={serviceItems} />
      </div>
    </section>
  );
}

export function ClinicalCredibility() {
  return (
    <section className={styles.leadership} aria-labelledby="leadership-heading">
      <div className="container">
        <Reveal className={styles.credibility}>
          <div>
            <Eyebrow>Meet Our Founder &amp; Clinical Director</Eyebrow>
            <h2 id="leadership-heading">Caroline McKnight</h2>
            <p className={styles.role}>Registered Nurse (Child) · Founder &amp; Clinical Director</p>
          </div>
          <div className={styles.years}>
            <strong>28+</strong> <span>years in nursing and clinical leadership</span>
          </div>
          <div className={styles.bio}>
            <p>Caroline draws on senior NHS and independent-sector experience as a Matron and Registered Manager and holds the Level 3 Award in Education and Training. A Basic Life Support Instructor, she leads clinical education, competency assessment and governance support and is individually accredited by C-CAF as a care consultant.</p>
            <TextLink href="/about-us#caroline">Meet Caroline</TextLink>
          </div>
          <div className={`editorial-photo ${styles.photo} ${styles.portrait}`}>
            <Image src="/assets/about-us-1.png" alt="Caroline McKnight, Founder and Clinical Director" fill sizes="(max-width: 620px) 52vw, (max-width: 1200px) 38vw, 420px" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainingOverview() {
  return (
    <section id="training" className={`section ${styles.training}`} aria-labelledby="training-heading">
      <div className="container">
        <Reveal className={styles.trainingPanel}>
          <div className={styles.trainingIntro}>
            <h2 id="training-heading">Explore Our Training</h2>
            <p>Explore nurse-led training for teams across healthcare, education and social care.</p>
          </div>
          <ul className={styles.subjects}>
            {trainingCategories.map(({ id, title }) => <li key={id}><h3><Link href={"/training#" + id}>{title}<ArrowUpRight size={18} aria-hidden="true" /></Link></h3></li>)}
          </ul>
          <div className={styles.trainingAction}><ButtonLink href="/training">Explore All Training Courses</ButtonLink></div>
        </Reveal>
      </div>
    </section>
  );
}

const serviceItems: ServiceItem[] = [
  {
    title: "Specialist Clinical Training",
    description: "Nurse-led programmes for teams supporting children and adults in health, education and social care.",
    image: "/assets/home-1.png",
    alt: "Caroline McKnight leads a clinical skills demonstration with two learners",
    position: "38% center",
    href: "/training",
  },
  {
    title: "Clinical Consultancy",
    description: "Independent support with governance, regulatory readiness, complex care and interim clinical leadership.",
    image: "/assets/original/service-team.webp",
    alt: "Colleagues discussing plans around a meeting table",
    href: "/clinical-consultancy",
  },
  {
    title: "Clinical Competency Assessments",
    description: "Supervised practice and task-specific, documented sign-off where commissioned and appropriate.",
    image: "/assets/original/bespoke-training.webp",
    alt: "Caroline McKnight in a clinical skills training room with a mannequin",
    position: "center 23%",
    href: "#competency-assessments",
  },
  {
    title: "Train-the-Trainer",
    description: "Programmes for organisations developing internal trainers, with content and assessment agreed in advance.",
    image: "/assets/original/education-training.webp",
    alt: "A facilitator speaking to participants in a group session",
    href: "#train-the-trainer",
  },
  {
    title: "Bespoke Training",
    description: "Person-specific programmes, combined sessions and refreshers tailored to your workforce and care setting.",
    image: "/assets/original/family-support.webp",
    alt: "A family and another adult talking together",
    href: "/training#bespoke-training",
  },
];

export function CompetencyAssessment() {
  return (
    <section id="competency-assessments" className={styles.programmes} aria-labelledby="assessment-heading">
      <div className="container">
        <Reveal className={styles.assessment}>
          <div className={styles.assessmentLabel}><Eyebrow>Practical skills and sign-off</Eyebrow></div>
          <div>
            <h2 id="assessment-heading">Clinical Competency Assessments</h2>
            <p>Demonstration, supervised practice and documented, task-specific sign-off can be commissioned where appropriate. Employers retain responsibility for authorisation, delegation and reassessment.</p>
            <TextLink href="/contact">Enquire About Assessments</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainingProgrammes() {
  return (
    <section className={styles.programmes} aria-label="Training programme enquiries">
      <Reveal className={`container ${styles.programmeGrid}`}>
        <article id="train-the-trainer">
          <h2>Train-the-Trainer</h2>
          <p>Develop your organisation’s internal training capability. Programmes can cover epilepsy and rescue medication, oxygen, suction, tracheostomy and non-invasive ventilation within the agreed clinical scope.</p>
          <TextLink href="/contact">Ask About Train-the-Trainer</TextLink>
        </article>
        <article>
          <h2>Bespoke Training</h2>
          <p>Nurse-led programmes tailored to your workforce and care setting, with face-to-face, online and out-of-hours options by arrangement.</p>
          <TextLink href="/training#bespoke-training">Explore Bespoke Training</TextLink>
        </article>
      </Reveal>
    </section>
  );
}
