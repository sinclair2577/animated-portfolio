import StudioEntry from "@/components/studio/studio-entry";
import { getExperiences, getPortfolios } from "@/data";
import { createTranslator } from "next-intl";
import en from "../../messages/en.json";
import zh from "../../messages/zh.json";

export const metadata = {
  title: en.Studio.metadataTitle,
  description: en.Studio.description,
};

export const viewport = { viewportFit: "cover" };

export default function Page() {
  const locales = Object.fromEntries(
    Object.entries({ en, zh }).map(([locale, messages]) => {
      const data = createTranslator({ locale, messages, namespace: "Data" });
      const { Studio, Home, About, Project, Contact } = messages;

      return [
        locale,
        {
          messages: {
            Studio,
            Home: { role: Home.role },
            About,
            Project,
            Contact,
          },
          projects: getPortfolios(data),
          experiences: getExperiences(data),
        },
      ];
    }),
  );

  return <StudioEntry locales={locales} />;
}
