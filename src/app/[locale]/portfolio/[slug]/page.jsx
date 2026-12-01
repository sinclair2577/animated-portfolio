import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { portfolios, getPortfolios } from "@/data";
import ProjectDetailContent from "./ProjectDetailContent";

export function generateStaticParams() {
  return portfolios.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params: { locale, slug } }) {
  const t = await getTranslations({ locale, namespace: "Data" });
  const project = getPortfolios(t).find((project) => project.slug === slug);
  return project ? { title: project.title, description: project.desc } : {};
}

export default async function ProjectDetailPage({ params: { locale, slug } }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Data" });
  const project = getPortfolios(t).find((project) => project.slug === slug);
  if (!project) notFound();
  return <ProjectDetailContent project={project} />;
}
