import { pageMetadata } from "@/data/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseCard } from "@/components/home-sections";
import { additionalCourses, courses } from "@/data/content";
import { ButtonLink, Eyebrow } from "@/components/ui";
export const metadata = pageMetadata("/training", "Clinical Training Courses", "Browse 21 nurse-led courses for professionals in healthcare, education and social care, with training for children’s and adults’ services.");
export default function Training() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className="container">
          <Eyebrow>Training catalogue</Eyebrow>
          <h1>
            Clinical Training <em>Courses</em>
          </h1>
          <p>
            Paediatric and Adult Clinical Training Courses for healthcare,
            education and social care professionals, supporting safe, confident
            and competent practice.
          </p>
          <p>
            Explore our courses below or contact us to discuss a tailored
            programme for your organisation.
          </p>
        </div>
      </section>
      <section className="section catalogue">
        <div className="container">
          <div className="course-grid">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
          <div className="catalogue-more">
            <Eyebrow>Further subjects from our training catalogue</Eyebrow>
            <h2>
              More ways to build <em>confidence.</em>
            </h2>
            <p>
              Explore the remaining courses and find the right training for your team.
            </p>
            <div className="subject-grid">
              {additionalCourses.map(({ title, slug }) => (
                <Link
                  href={`/training/${slug}`}
                  key={slug}
                >
                  {title}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <ButtonLink href="/contact">
              Enquire About Bespoke Training
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
