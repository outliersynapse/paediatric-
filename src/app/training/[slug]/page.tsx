import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/content";
import { ButtonLink, Eyebrow } from "@/components/ui";
export function generateStaticParams() {
  return courses
    .filter((c) => c.slug !== "medication-management")
    .map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: courses.find((c) => c.slug === slug)?.title || "Course preview",
  };
}
export default async function CoursePreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course || slug === "medication-management") notFound();
  return (
    <main id="main-content">
      <section className="section course-preview">
        <div className="container detail-hero-grid">
          <div>
            <Link className="breadcrumb" href="/training">
              ← All Training Courses
            </Link>
            <Eyebrow>Course preview · Phase 1</Eyebrow>
            <h1>{course.title}</h1>
            <p>
              This course is part of our clinical training catalogue. This
              preview shows the proposed design; the full course content has not
              been implemented in Phase 1.
            </p>
            <p>
              Contact us to discuss training for your organisation, or explore
              Medication Management for a complete course detail prototype.
            </p>
            <div className="preview-actions">
              <ButtonLink href="/#contact">Enquire About Training</ButtonLink>
              <Link className="text-link" href="/medication-management">
                View Medication Management →
              </Link>
            </div>
          </div>
          <div className="detail-image">
            <Image
              src={course.image}
              alt={course.alt}
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}
