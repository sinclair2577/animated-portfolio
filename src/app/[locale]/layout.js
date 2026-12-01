import DocumentLanguage from "@/components/document-language";
import { ThemeProvider } from "@/components/theme-provider";
import TransitionProvider from "@/components/transitionProvider";
import { routing } from "@/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }) {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children, params: { locale } }) {
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone="Asia/Shanghai"
    >
      <DocumentLanguage locale={locale} />
      {/* <CustomCursor /> */}
      <ThemeProvider>
        <TransitionProvider>{children}</TransitionProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
