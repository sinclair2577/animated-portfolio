"use client";
import { Marquee, TextReveal } from "@/components/animations";
import { Link, useRouter } from "@/i18n/navigation";
import { ArrowUpRight, Box } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

const Model = dynamic(() => import("@/components/model"), { ssr: false });

const Homepage = () => {
  const t = useTranslations("Home");
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-[calc(100vh-6rem)]"
    >
      {/* Hero Section */}
      <div className="flex min-h-[calc(100svh-6rem)] flex-col px-4 sm:px-8 md:px-12 lg:h-[calc(100vh-6rem)] lg:flex-row lg:px-20 xl:px-48">
        {/* Model Container */}
        <div className="relative h-[clamp(12rem,35svh,30rem)] shrink-0 lg:h-full lg:w-1/2">
          <Model />
        </div>

        {/* Text Container */}
        <div className="flex flex-1 flex-col items-center justify-center gap-4 pb-8 sm:gap-6 lg:h-full lg:w-1/2 lg:flex-none lg:pb-0">
          {/* Greeting */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400 sm:text-base"
          >
            {t("role")}
          </motion.span>

          {/* Title with text reveal animation */}
          <TextReveal
            text={t("greeting")}
            className="justify-center text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl"
            mode="char"
            delay={0.5}
            staggerDelay={0.04}
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="max-w-lg text-center text-sm leading-relaxed text-gray-500 dark:text-white/70 sm:text-base md:text-lg"
          >
            {t("description")}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <button
                className="group relative overflow-hidden rounded-full bg-black px-6 py-3 font-medium text-white transition-transform duration-300 hover:scale-105 dark:bg-white dark:text-black sm:px-8 sm:py-4"
                onClick={() => router.push("/portfolio")}
              >
                <span className="relative z-10">{t("work")}</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </button>
              <button
                className="rounded-full border-2 border-black px-6 py-3 font-medium transition-all duration-300 hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black sm:px-8 sm:py-4"
                onClick={() => router.push("/contact")}
              >
                {t("contact")}
              </button>
            </div>
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-indigo-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-indigo-300"
            >
              <Box className="size-4" aria-hidden="true" />
              {t("studio")}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
            className="mt-8 hidden flex-col items-center gap-2 lg:flex"
          >
            <span className="text-xs uppercase tracking-widest text-gray-400">
              {t("scroll")}
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="flex h-8 w-5 justify-center rounded-full border-2 border-gray-400 pt-1"
            >
              <motion.div className="h-2 w-1 rounded-full bg-gray-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Section - 技术栈滚动展示 */}
      <div className="border-y border-gray-200 py-8 dark:border-gray-800 sm:py-12">
        <Marquee
          text="React  /  TypeScript  /  Next.js  /  Python  / RAG /  FastAPI  /  PostgreSQL  /  Redis  /  Docker  /"
          duration={25}
          className="text-2xl font-bold text-gray-200 dark:text-gray-800 sm:text-3xl md:text-4xl"
        />
      </div>
    </motion.div>
  );
};

export default Homepage;
