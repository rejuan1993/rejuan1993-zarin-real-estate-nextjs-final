import type { MetadataRoute } from "next";
import { projectProperties } from "@/data/properties";
import { blogPosts } from "@/data/blog-posts";

const routes = [
  "",
  "/about",
  "/properties",
  "/properties/new-constructions",
  "/properties/ready-flats",
  "/properties/commercial-spaces",
  "/properties/details",
  "/services",
  "/contact",
  "/thank-you",
  "/add-listing",
  "/login",
  "/dashboard",
  "/faq",
  "/blog",
  "/privacy-policy",
  "/terms-of-use"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zarin-real-estate.com";
  const projectRoutes = projectProperties.map((project) => `/properties/${project.categorySlug}/${project.slug}`);
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...routes, ...projectRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
