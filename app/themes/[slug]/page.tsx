import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTheme, themes } from "@/lib/event";
import { ThemeDetail } from "@/components/ThemeDetail";

export function generateStaticParams() {
  return themes.map((t) => ({ slug: t.slug }));
}

// Next.js 16: params is a Promise
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const theme = getTheme(slug);
  return theme ? { title: theme.title, description: theme.summary } : {};
}

export default async function ThemePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = themes.findIndex((t) => t.slug === slug);
  if (index === -1) notFound();

  const theme = themes[index];
  const next = themes[(index + 1) % themes.length];

  return <ThemeDetail theme={theme} next={next} />;
}
