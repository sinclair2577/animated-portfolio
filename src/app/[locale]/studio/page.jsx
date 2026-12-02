import Studio from "@/components/studio/studio";
import { getPortfolios } from "@/data";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const viewport = { viewportFit: "cover" };

export async function generateMetadata({ params: { locale } }) {
  const t = await getTranslations({ locale, namespace: "Studio" });
  return { title: t("metadataTitle"), description: t("description") };
}

export default async function StudioPage({ params: { locale } }) {
  setRequestLocale(locale);
  const t = await getTranslations("Data");
  const projects = getPortfolios(t)
    .filter((project) => project?.slug && project.title)
    .map(
      ({
        slug,
        img,
        title,
        summary,
        desc,
        role,
        techStack,
        previewFeatures,
      }) => ({
        slug,
        img: typeof img === "string" ? img : null,
        title,
        summary: summary || desc || "",
        role: role || "",
        technologies: Array.isArray(techStack) ? techStack.filter(Boolean) : [],
        features: Array.isArray(previewFeatures)
          ? previewFeatures.filter(Boolean).slice(0, 2)
          : [],
      }),
    );

  return <Studio projects={projects} />;
}
