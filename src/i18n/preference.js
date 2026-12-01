export const localeStorageKey = "portfolio.locale.v1";

export function rememberLocale(locale) {
  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    // Language navigation also works when browser storage is unavailable.
  }
}

export function preferredLocale() {
  try {
    const savedLocale = window.localStorage.getItem(localeStorageKey);
    if (savedLocale === "zh" || savedLocale === "en") return savedLocale;
  } catch {
    // Fall back to the browser language when storage is unavailable.
  }

  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const language of languages) {
    const primaryLanguage = language?.toLowerCase().split("-")[0];
    if (primaryLanguage === "zh" || primaryLanguage === "en") {
      return primaryLanguage;
    }
  }
  return "en";
}
