import { ogCard, ogSize } from "@/lib/og-card";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return ogCard({
    eyebrow: "Portfolio",
    title: profile.name,
    sub: profile.title,
    foot: "portfolio-nello-aurelius.vercel.app",
  });
}
