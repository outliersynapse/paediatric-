import { pageMetadata } from "@/data/site";
import Image from "next/image";
import Link from "next/link";
import { Check, ClipboardCheck, ArrowRight } from "lucide-react";
import { medication } from "@/data/content";
import { ButtonLink, Eyebrow } from "@/components/ui";
export const metadata = pageMetadata("/medication-management", "Medication Management Training", "Explore the Medication Management course overview, learning outcomes and practical learning for staff supporting children and young people with prescribed medicines.");
export default function MedicationManagement() {
  return (
    <main id="main-content">
      <section className="detail-hero">
        <div className="container">
          <Link className="breadcrumb" href="/training">
            ← All Training Courses
          </Link>
          <div className="detail-hero-grid">
            <div>
              <Eyebrow>Specialist nurse-led clinical training</Eyebrow>
              <h1>
                Medication
                <br />
                <em>Management</em>
                <br />
                Training
              </h1>
              <p>{medication.overview[0]}</p>
              <ButtonLink href="/contact">Enquire Now</ButtonLink>
            </div>
            <div className="detail-image">
              <Image
                src="/assets/medication-management-1.jpeg"
                alt="Medication management training image from the original course page"
                fill
                sizes="(max-width: 767px) 100vw, 45vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section course-detail">
        <div className="container detail-layout">
          <aside className="course-sidebar">
            <Eyebrow>Inside this course</Eyebrow>
            <nav aria-label="Course contents">
              {[
                ["overview", "Course overview"],
                ["outcomes", "Learning outcomes"],
                ["topics", "Key topics"],
                ["participants", "Who should attend"],
                ["practical", "Practical learning"],
              ].map(([id, title]) => (
                <a key={id} href={`#${id}`}>
                  {title}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="sidebar-note">
              <ClipboardCheck size={29} strokeWidth={1.4} aria-hidden="true" />
              <p>
                Competency assessment is subject to individual care plans,
                organisational policies and professional responsibilities.
              </p>
            </div>
          </aside>
          <div className="detail-content">
            <section id="overview">
              <Eyebrow>01 / Understanding the course</Eyebrow>
              <h2>
                Course <em>overview</em>
              </h2>
              {medication.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
            <section id="outcomes">
              <Eyebrow>02 / Developing your practice</Eyebrow>
              <h2>
                Learning <em>outcomes</em>
              </h2>
              <p>By the end of the course, participants should be able to:</p>
              <ul className="outcome-list">
                {medication.outcomes.map((item) => (
                  <li key={item}>
                    <Check size={19} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section id="topics">
              <Eyebrow>03 / What the course covers</Eyebrow>
              <h2>
                Key <em>topics</em>
              </h2>
              <div className="topic-grid">
                {medication.topics.map(([title, text]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </section>
            <section id="participants">
              <Eyebrow>04 / Suitable participants</Eyebrow>
              <h2>
                Who should <em>attend?</em>
              </h2>
              <p>
                Nurses, healthcare assistants, education staff, residential
                children’s home staff, carers and other health, education or
                social-care professionals involved with medicines.
              </p>
              <ul className="participants-list">
                {medication.participants.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section id="practical">
              <Eyebrow>05 / Knowledge into practice</Eyebrow>
              <h2>
                Practical <em>learning</em>
              </h2>
              <p>{medication.practical}</p>
              <div className="assessment-note">
                <ClipboardCheck size={25} aria-hidden="true" />
                <div>
                  <h3>Competency assessment & authorisation</h3>
                  <p>{medication.assessment}</p>
                </div>
              </div>
            </section>
            <div className="course-enquiry">
              <h2>
                Discuss your <em>training needs.</em>
              </h2>
              <ButtonLink href="/contact">Enquire Now</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
