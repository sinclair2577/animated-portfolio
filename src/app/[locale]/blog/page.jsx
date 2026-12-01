"use client";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { assetPath } from "@/lib/paths";
import { motion } from "motion/react";
import matter from "gray-matter";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { ScrollReveal } from "@/components/animations";

const BlogPage = () => {
  const locale = useLocale();
  const t = useTranslations("Blog");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [mdData, setMdData] = useState();
  const [mdContent, setMdContent] = useState();
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setMdData(undefined);
    fetch(assetPath(`/posts/${locale}/react-concepts.md`), {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Article request failed");
        return response.text();
      })
      .then((text) => {
        if (controller.signal.aborted) return;
        const article = matter(text);
        setMdContent(article.content);
        setMdData(article.data);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [locale, retryCount]);

  const reformatDate = (date) =>
    new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(new Date(date));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex min-h-screen w-full justify-center py-8 sm:py-12"
    >
      <div className="w-full max-w-4xl">
        {loading && (
          <p role="status" className="p-8 text-center">
            {t("loading")}
          </p>
        )}
        {error && (
          <div role="alert" className="space-y-4 p-8 text-center">
            <p>{t("error")}</p>
            <button
              className="rounded-full border px-5 py-2"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              {t("retry")}
            </button>
          </div>
        )}
        {mdData && (
          <div className="flex w-full flex-col items-center px-4 sm:px-6 md:px-8">
            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8 w-full text-center"
            >
              <div className="mb-6 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  Blog Post
                </span>
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
              </div>

              <h1 className="mb-4 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl lg:text-4xl">
                {mdData.title}
              </h1>

              <div className="flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{mdData.author}</span>
                <span className="h-1 w-1 rounded-full bg-gray-400" />
                <span>{reformatDate(mdData.date)}</span>
              </div>
            </motion.div>

            {/* Cover Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mx-auto mb-10 aspect-video w-full max-w-[640px] overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={assetPath(mdData.hero_image)}
                width={640}
                height={360}
                className="h-auto w-full object-cover"
                alt={mdData.title || t("cover")}
              />
            </motion.div>

            {/* Divider */}
            <div className="divider-animated mb-10 w-full max-w-[800px]" />

            {/* Article Content */}
            <ScrollReveal variant="fadeUp" delay={0.2} className="w-full">
              <div className="prose prose-gray dark:prose-invert prose-headings:tracking-tight prose-p:leading-relaxed prose-a:text-purple-500 mx-auto flex w-full max-w-[800px] flex-col px-4 sm:px-5">
                <ReactMarkdown>{mdContent}</ReactMarkdown>
              </div>
            </ScrollReveal>

            {/* Footer */}
            <div className="divider-animated mb-6 mt-10 w-full max-w-[800px]" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mx-auto flex w-full max-w-[800px] items-center justify-between px-4 pb-12 text-xs text-gray-400 sm:text-sm"
            >
              <span>
                {t("author")} {mdData.author}
              </span>
              <span>{reformatDate(mdData.date)}</span>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BlogPage;
