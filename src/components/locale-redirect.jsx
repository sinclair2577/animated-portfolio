"use client";

import { useEffect } from "react";
import { preferredLocale, rememberLocale } from "@/i18n/preference";
import { assetPath } from "@/lib/paths";

export default function LocaleRedirect() {
  useEffect(() => {
    const locale = preferredLocale();
    const destination = assetPath(`/${locale}/`);
    window.location.replace(
      `${destination}${window.location.search}${window.location.hash}`,
    );
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-2xl font-semibold">Sinclair</h1>
      <p>正在选择语言 · Choosing your language</p>
      <nav aria-label="选择语言 / Choose language" className="flex gap-6">
        <a
          href={assetPath("/zh/")}
          onClick={() => rememberLocale("zh")}
          lang="zh-CN"
        >
          中文
        </a>
        <a
          href={assetPath("/en/")}
          onClick={() => rememberLocale("en")}
          lang="en"
        >
          English
        </a>
      </nav>
    </main>
  );
}
