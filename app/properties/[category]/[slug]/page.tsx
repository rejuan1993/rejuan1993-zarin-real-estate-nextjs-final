import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectProperties } from "@/data/properties";
import ProjectDetailsClient from "./ProjectDetailsClient";

type ProjectDetailsPageProps = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projectProperties.map((project) => ({
    category: project.categorySlug,
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailsPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);

  if (!project) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: `${project.title} | ${project.category}`,
    description: `${project.title} in ${project.location}: ${project.beds} Bed, ${project.baths} Bath, ${project.sqft}.`,
  };
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { category, slug } = await params;
  const project = getProjectBySlug(category, slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsClient project={project} />;
}
