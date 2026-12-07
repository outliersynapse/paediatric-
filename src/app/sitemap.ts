import type { MetadataRoute } from "next";
import { additionalCourses, courses, navigation } from "@/data/content";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...[...courses, ...additionalCourses].map(({ slug }) =>
      slug === "medication-management" ? "/medication-management" : `/training/${slug}`,
    ),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
