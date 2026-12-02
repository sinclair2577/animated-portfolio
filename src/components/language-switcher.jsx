"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { rememberLocale } from "@/i18n/preference";

export default function LanguageSwitcher({ className } = {}) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Navigation");
  const nextLocale = locale === "zh" ? "en" : "zh";

  function preserveLocation(event) {
    if (event.defaultPrevented) return;
    rememberLocale(nextLocale);
    // Read at click time so static pages also retain the query and anchor.
    if (!window.location.search && !window.location.hash) return;
    const link = event.currentTarget;
    const destination = new URL(link.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    link.href = destination.href;
    const modifiedClick =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;
    if (modifiedClick || (link.target && link.target !== "_self")) return;
    event.preventDefault();
    window.location.assign(destination.href);
  }

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      prefetch={false}
      onClick={preserveLocation}
      hrefLang={nextLocale === "zh" ? "zh-CN" : "en"}
      aria-label={t("switchLanguage")}
      className={
        className ??
        "inline-flex h-8 w-12 shrink-0 items-center justify-center rounded-full border border-black/20 px-2 text-sm font-medium dark:border-white/30"
      }
    >
      {nextLocale === "zh" ? "中文" : "EN"}
    </Link>
  );
}
