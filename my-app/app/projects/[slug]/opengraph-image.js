import { ogCard, ogSize, publicImage } from "@/lib/og-card";
import { profile, projects } from "@/data/profile";

export const alt = "Project preview";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug) ?? projects[0];
  return ogCard({
    eyebrow: `Project · ${project.kind}`,
    title: project.name,
    sub: project.summary,
    foot: `${profile.name} · ${profile.title}`,
    image: publicImage(project.image?.src),
  });
}
