"use client";

import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from "next-intl";
import { useEffect, useState } from "react";
import Studio from "./studio";

const localeStorageKey = "portfolio.locale.v1";

function preferredLocale() {
  try {
    const saved = window.localStorage.getItem(localeStorageKey);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Browser language still works when storage is unavailable.
  }

  const language = window.navigator.language ?? "";
  return /^zh(?:-|$)/i.test(language) ? "zh" : "en";
}

export default function StudioEntry({ locales }) {
  const [locale, setLocale] = useState("en");
  const { messages, projects, experiences } = locales[locale];

  useEffect(() => setLocale(preferredLocale()), []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = messages.Studio.metadataTitle;
  }, [locale, messages.Studio.metadataTitle]);

  function changeLocale(nextLocale) {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(localeStorageKey, nextLocale);
    } catch {
      // The selected language still applies to the current page.
    }
  }

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone="Asia/Shanghai"
    >
      <ThemeProvider>
        <Studio
          projects={projects}
          experiences={experiences}
          onLanguageChange={changeLocale}
        />
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
