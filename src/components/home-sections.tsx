import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  ClipboardCheck,
  Heart,
  Mail,
  Monitor,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  additionalCourses,
  consultancyDescription,
  consultancyServices,
  courses,
  email,
  expertise,
  heroDescription,
  testimonials,
  values,
} from "@/data/content";
import { ButtonLink, Eyebrow } from "./ui";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";
import trainingStyles from "./training-overview.module.css";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Eyebrow>
            <span className="eyebrow-line" />
            Specialist nurse-led expertise
          </Eyebrow>
          <h1 id="hero-heading">
            Clinical Training <span className="ampersand">&</span>
            <br />
            <em>Healthcare</em>
            <br />
            <em>Consultancy</em>
          </h1>
          <p className="hero-description">{heroDescription}</p>
          <div className="hero-actions">
            <ButtonLink href="/training">Explore Training</ButtonLink>
            <ButtonLink href="/clinical-consultancy" secondary>
              Explore Consultancy
            </ButtonLink>
          </div>
          <div className="hero-footnote">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>
              Children’s & adult services <span className="divider-dot">·</span>{" "}
              Across the UK
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image">
            <Image
              src="/assets/home-1.png"
              alt="Source website image of nurse-led practical clinical training using a paediatric mannequin"
              fill
              sizes="(max-width: 767px) 100vw, 56vw"
              priority
            />
          </div>
          <div className="image-side-label">
            Knowledge into practice. Confidence into care.
          </div>
          <div className="experience-note">
            <span className="experience-icon">
              <Stethoscope size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <div>
              <strong>28+ years</strong>
              <p>of nursing & clinical leadership</p>
            </div>
            <span className="note-line" />
          </div>
        </div>
      </div>
      <div className="container hero-bottom">
        <p>Supporting the people who care for others.</p>
        <a href="#training" aria-label="Discover our clinical training">
          Discover our expertise
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function TrustSection() {
  const items = [
    {
      icon: Stethoscope,
      title: "Registered Nurse (Child)",
      text: "Senior clinical leadership",
    },
    {
      icon: ClipboardCheck,
      title: "Practical competency",
      text: "Assessment where appropriate",
    },
    {
      icon: BookOpen,
      title: "Tailored to your team",
      text: "Training for organisations",
    },
    {
      icon: Monitor,
      title: "Flexible delivery",
      text: "Face-to-face & online",
    },
  ];
  return (
    <section
      className="trust-section"
      aria-label="Clinical experience and training approach"
    >
      <div className="container trust-grid">
        {items.map(({ icon: Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <Icon size={27} strokeWidth={1.35} aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CourseCard({
  course,
  index,
}: {
  course: (typeof courses)[number];
  index: number;
}) {
  return (
    <article className="course-card">
      <Link
        href={
          course.slug === "medication-management"
            ? "/medication-management"
            : `/training/${course.slug}`
        }
        className="course-image-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="course-image">
          <Image
            src={`/assets/course-art/${course.slug}.svg`}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
          <span className="course-number">0{index + 1}</span>
        </div>
      </Link>
      <div className="course-card-body">
        <p className="course-type">Clinical training</p>
        <h3>{course.title}</h3>
        <Link
          href={
            course.slug === "medication-management"
              ? "/medication-management"
              : `/training/${course.slug}`
          }
          className="course-link"
          aria-label={`View course: ${course.title}`}
        >
          View Course
          <span>
            <ArrowRight size={18} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  );
}

export function TrainingSection() {
  const courseCount = courses.length + additionalCourses.length;

  return (
    <section id="training" aria-labelledby="training-heading" className="section">
      <div className={`container ${trainingStyles.overview}`}>
        <Reveal>
          <div className={trainingStyles.copy}>
            <Eyebrow>Specialist Clinical Training</Eyebrow>
            <h2 id="training-heading">
              Building confidence. <em>Enhancing care.</em>
            </h2>
            <p className={trainingStyles.description}>
              Explore our comprehensive range of nurse-led clinical training
              courses designed to develop knowledge, practical skills and
              confidence in delivering care.
            </p>
            <p className={trainingStyles.stat}>
              <strong>{courseCount}</strong>
              <span>Specialist training courses</span>
            </p>
            <ButtonLink href="/training">Explore All Training Courses</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={trainingStyles.image}>
            <Image
              src="/assets/home-1.png"
              alt="A nurse demonstrates a clinical skill on a paediatric training mannequin while two colleagues observe"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1440px) 51vw, 700px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ConsultancySection() {
  return (
    <section id="consultancy" className="consultancy-section">
      <div className="container consultancy-grid">
        <div className="consultancy-visual">
          <Image
            src="/assets/home-7.jpg"
            alt="Group discussion in a clinical learning setting, from the existing website"
            fill
            sizes="(max-width: 767px) 100vw, 45vw"
          />
          <div className="consultancy-image-caption">
            <ShieldCheck size={21} aria-hidden="true" />
            <span>
              Expert guidance.
              <br />
              Stronger clinical practice.
            </span>
          </div>
        </div>
        <div className="consultancy-copy">
          <Eyebrow>Clarity. Confidence. Clinical leadership.</Eyebrow>
          <h2>
            Clinical
            <br />
            <em>Consultancy</em>
          </h2>
          <p>{consultancyDescription}</p>
          <ul className="service-list">
            {consultancyServices.map((item, index) => (
              <li key={item}>
                <span>0{index + 1}</span>
                {item}
                <ArrowRight size={17} aria-hidden="true" />
              </li>
            ))}
          </ul>
          <ButtonLink href="/contact" light>
            Enquire Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ValuesSection() {
  const icons = [Award, ShieldCheck, Heart];
  return (
    <section className="section values-section">
      <div className="container">
        <div className="values-heading">
          <Eyebrow>The principles behind our practice</Eyebrow>
          <h2>
            Our <em>Values</em>
          </h2>
        </div>
        <div className="values-grid">
          {values.map((value, i) => {
            const Icon = icons[i];
            return (
              <article key={value.title}>
                <Icon size={32} strokeWidth={1.2} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section className="expertise-section">
      <div className="container expertise-grid">
        <div>
          <Eyebrow>Beyond the classroom</Eyebrow>
          <h2>
            The Difference
            <br />
            Our <em>Expertise</em>
            <br />
            Makes
          </h2>
          <div className="expertise-rule" />
          <p>
            Drawing on over 28 years of nursing experience and senior clinical
            leadership, we deliver bespoke, evidence-informed training tailored
            to the needs of each organisation, its workforce and the people they
            support.
          </p>
        </div>
        <div className="expertise-list">
          {expertise.map((item, i) => (
            <article key={item.title}>
              <span className="expertise-index">0{i + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <Check size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutIntroduction() {
  return (
    <section className="section caroline-section" aria-labelledby="about-intro">
      <div className="container">
        <Reveal>
          <div className="detail-hero-grid">
            <div>
              <Eyebrow>About Us</Eyebrow>
              <h2 id="about-intro">Paediatric <em>Training Solutions</em></h2>
              <p>Founded by Caroline McKnight, we provide nurse-led training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.</p>
              <ButtonLink href="/about-us">Learn More About Us</ButtonLink>
            </div>
            <div className="detail-image">
              <Image src="/assets/about-us-1.png" alt="Caroline McKnight, founder and Clinical Director" fill sizes="(max-width: 767px) 90vw, 45vw" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CarolineProfile() {
  return (
    <section
      id="caroline"
      className="section caroline-section"
    >
      <div className="container caroline-grid">
        <div className="portrait-wrap">
          <Image
            src="/assets/about-us-1.png"
            alt="Caroline McKnight — profile image from the existing About Us page"
            fill
            sizes="(max-width: 767px) 100vw, 40vw"
          />
          <div className="portrait-label">
            <span>Experience with purpose.</span>
            <Stethoscope size={23} aria-hidden="true" />
          </div>
        </div>
        <div className="caroline-copy">
          <Eyebrow>Meet our founder</Eyebrow>
          <h2>Caroline <em>McKnight</em></h2>
          <p className="profile-role">
            Founder & Clinical Director
            <br />
            <span>Registered Nurse (Child)</span>
          </p>
          <p>Caroline founded Paediatric Training Solutions after more than 28 years in paediatric nursing and clinical leadership, including roles as NHS Matron and Registered Manager.</p>
          <p>She leads the company’s nurse-led training and consultancy for children’s and adults’ services.</p>
          <div className="profile-credential">
            <BadgeCheck size={23} strokeWidth={1.5} aria-hidden="true" />
            <span>Individually C-CAF accredited care consultant</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="testimonial-heading">
          <div>
            <Eyebrow>Real experiences. Meaningful impact.</Eyebrow>
            <h2>
              Trusted by <em>Professionals</em>
            </h2>
          </div>
          <p>Client feedback</p>
        </div>
        <div className="testimonial-marquee">
          <label className="testimonial-pause">
            <input type="checkbox" /> Pause scrolling
          </label>
          <div className="testimonial-window" tabIndex={0} role="region" aria-label="Client testimonials">
            <div className="testimonial-track">
              {[false, true].map((duplicate) => (
                <div className="testimonial-sequence" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                  {testimonials.map((item, i) => (
                    <figure key={item.quote}>
                      <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                      <blockquote>{item.quote}</blockquote>
                      <figcaption>
                        <span className="testimonial-line" />
                        Client feedback<span>{item.date}</span>
                      </figcaption>
                      <span className="sr-only">
                        Testimonial {i + 1} of {testimonials.length}. No individual attribution is provided
                        on the source website.
                      </span>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ dedicated = false }: { dedicated?: boolean }) {
  const Heading = dedicated ? "h1" : "h2";
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Eyebrow>Let’s talk about your organisation</Eyebrow>
          <Heading>
            Contact <em>Us</em>
          </Heading>
          <p>
            Please tell us about your clinical training or clinical consultancy
            enquiry, and how we can support your organisation.
          </p>
          <a className="contact-email" href={`mailto:${email}`}>
            <Mail size={22} strokeWidth={1.4} aria-hidden="true" />
            <span>
              <small>Email us</small>
              {email}
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <div className="contact-aside">
            <Stethoscope size={31} strokeWidth={1.2} aria-hidden="true" />
            <p>
              Specialist nurse-led support.
              <br />
              Tailored to the needs of your organisation.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

