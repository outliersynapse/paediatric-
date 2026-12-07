import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { additionalCourses, courses } from "@/data/content";
import { courseDetails } from "@/data/course-details";
import { pageMetadata } from "@/data/site";
import { ButtonLink, Eyebrow } from "@/components/ui";
import styles from "../../company.module.css";

type CoursePageProps = { params: Promise<{ slug: string }> };
const featuredCourses = courses.filter(({ slug }) => slug !== "medication-management");
const detailCourses = [...featuredCourses, ...additionalCourses];

export function generateStaticParams() {
  return detailCourses.map(({ slug }) => ({ slug }));
}

async function getCourse({ params }: CoursePageProps) {
  const { slug } = await params;
  const featured = featuredCourses.find((item) => item.slug === slug);
  const course = featured ?? additionalCourses.find((item) => item.slug === slug);
  if (!course) notFound();
  return { course, featured, details: courseDetails[slug] };
}

export async function generateMetadata(props: CoursePageProps) {
  const { course, details } = await getCourse(props);
  return pageMetadata(`/training/${course.slug}`, course.title, details.overview);
}

export default async function CoursePage(props: CoursePageProps) {
  const { course, featured, details } = await getCourse(props);
  return (
    <main id="main-content">
      <section className="section course-preview">
        <div className={`container ${styles.split}`}>
          <div>
            <Link className="breadcrumb" href="/training">← All Training Courses</Link>
            <Eyebrow>Clinical Training</Eyebrow>
            <h1>{course.title}</h1>
            <p>{details.overview}</p>
            <div className="preview-actions">
              <ButtonLink href="/contact">Enquire About Training</ButtonLink>
              <a className="text-link" href={`https://www.paediatrictrainingsolutions.co.uk/${course.slug}`}>Full course information on the original website <span aria-hidden="true">→</span></a>
            </div>
          </div>
          {featured ? (
            <div className={styles.photo}>
              <Image src={featured.image} alt={featured.alt} fill sizes="(max-width: 767px) 90vw, 45vw" />
            </div>
          ) : (
            <aside className={styles.panel}>
              <h2>Training for <em>your team</em></h2>
              <p>Discuss the course and your organisation’s training needs with Paediatric Training Solutions.</p>
              <Link className="text-link" href="/training">Browse all courses</Link>
            </aside>
          )}
        </div>
      </section>
    </main>
  );
}
