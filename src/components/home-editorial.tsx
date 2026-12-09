import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogue } from "@/data/catalogue";
import { consultancyServices, supportAudiences, trainingAreas } from "@/data/content";
import { ButtonLink, Eyebrow, TextLink } from "./ui";
import styles from "./home-editorial.module.css";

const responsiveImage = "(max-width: 760px) 92vw, (max-width: 1350px) 48vw, 630px";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.feature}`}>
        <div className={styles.heroCopy}>
          <Eyebrow>Specialist nurse-led expertise</Eyebrow>
          <h1 id="hero-heading">Clinical training & healthcare consultancy</h1>
          <p>Practical clinical education, competency assessment and consultancy for children’s and adults’ services across the UK.</p>
          <div className={styles.actions}>
            <ButtonLink href="/training">Explore Training</ButtonLink>
            <ButtonLink href="/contact" secondary>Make an Enquiry</ButtonLink>
          </div>
        </div>
        <div className={`${styles.photo} ${styles.heroPhoto}`}>
          <Image src="/assets/home-1.png" alt="A trainer demonstrates clinical skills on a paediatric mannequin with two learners" fill sizes={responsiveImage} priority />
        </div>
      </div>
    </section>
  );
}

export function ClinicalCredibility() {
  return (
    <section className={styles.credibility} aria-label="Clinical leadership">
      <div className={`container ${styles.credibilityGrid}`}>
        <div className={styles.years}><strong>28+</strong><span>years in nursing and clinical leadership</span></div>
        <div>
          <p><strong>Led by Caroline McKnight</strong>, Registered Nurse (Child) and Clinical Director. Caroline draws on senior NHS and independent-sector experience as a Matron and Registered Manager and is individually accredited by C-CAF as a care consultant.</p>
          <TextLink href="/about-us#caroline">Meet Caroline</TextLink>
        </div>
      </div>
    </section>
  );
}

export function TrainingOverview() {
  return (
    <section id="training" className={`section ${styles.training}`} aria-labelledby="training-heading">
      <div className="container">
        <div className={styles.feature}>
          <div>
            <Eyebrow>Specialist clinical training</Eyebrow>
            <h2 id="training-heading">Training for the care your team provides</h2>
            <p className={styles.intro}>We tailor nurse-led training to your workforce, service and the people you support. Programmes combine practical demonstrations and scenarios with competency assessment and documented sign-off where appropriate.</p>
            <p className={styles.intro}>Face-to-face, online and out-of-hours delivery is available by arrangement.</p>
            <ButtonLink href="/training">Explore All {catalogue.length} Training Courses</ButtonLink>
          </div>
          <div className={`${styles.photo} ${styles.trainingPhoto}`}>
            <Image src="/assets/original/bespoke-training.webp" alt="Caroline McKnight with a resuscitation training mannequin" fill sizes={responsiveImage} />
          </div>
        </div>
        <div className={styles.subjects}>
          {trainingAreas.map(({ title, courses }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {catalogue.filter(({ slug }) => courses.includes(slug)).map((course) =>
                  <li key={course.slug}><Link href={course.href}>{course.title} <ArrowUpRight size={13} aria-hidden="true" /></Link></li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConsultancyOverview() {
  return (
    <section id="consultancy" className={`section ${styles.consultancy}`} aria-labelledby="consultancy-heading">
      <div className={`container ${styles.feature}`}>
        <div className={styles.photo}>
          <Image src="/assets/home-7.jpg" alt="Healthcare professionals discussing their work in a meeting room" fill sizes={responsiveImage} />
        </div>
        <div>
          <Eyebrow>Clinical governance and leadership</Eyebrow>
          <h2 id="consultancy-heading">Clinical consultancy</h2>
          <p className={styles.intro}>Caroline brings senior clinical and service management experience to children’s and adults’ services. We work with teams to prepare for inspection, develop staff, and improve quality, safety and person-centred care.</p>
          <ul className={styles.remit}>{consultancyServices.map(service => <li key={service}>{service}</li>)}</ul>
          <ButtonLink href="/clinical-consultancy" light>Explore Clinical Consultancy</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function WhoWeSupport() {
  return (
    <section className={`section ${styles.support}`} aria-labelledby="support-heading">
      <div className={`container ${styles.feature}`}>
        <div>
          <Eyebrow>Across healthcare, education and social care</Eyebrow>
          <h2 id="support-heading">Who we support</h2>
          <p className={styles.intro}>We work with teams that support children, young people and adults in community healthcare, education, residential services and children’s homes.</p>
          <TextLink href="/about-us#who-we-work-with">How We Work With Organisations</TextLink>
        </div>
        <ul className={styles.audiences}>{supportAudiences.map(({ title }) => <li key={title}>{title}</li>)}</ul>
      </div>
    </section>
  );
}

export function MeetCaroline() {
  return (
    <section className="section" aria-labelledby="meet-caroline-heading">
      <div className={`container ${styles.founder}`}>
        <div className={`${styles.photo} ${styles.portrait}`}>
          <Image src="/assets/about-us-1.png" alt="Caroline McKnight, Founder and Clinical Director" fill sizes="(max-width: 760px) 72vw, 360px" />
        </div>
        <div>
          <Eyebrow>Founder & Clinical Director</Eyebrow>
          <h2 id="meet-caroline-heading">Meet Caroline McKnight</h2>
          <p className={styles.intro}>Caroline founded Paediatric Training Solutions after seeing how difficult it could be for schools, care organisations and healthcare providers to support children with complex health needs. She built the service to give teams practical training and specialist support in the settings where they deliver care.</p>
          <ButtonLink href="/about-us">Learn More About Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
