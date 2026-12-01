"use client";

import { useEffect } from "react";

export default function DocumentLanguage({ locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  return null;
}
