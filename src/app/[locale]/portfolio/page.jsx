"use client";
import { ScrollReveal } from "@/components/animations";
import ProjectGallery from "@/components/project-gallery";
import ProjectDetailsDialog from "@/components/project-details-dialog";
import { getPortfolios } from "@/data/index";
import { Link } from "@/i18n/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

function ProjectBackground({ project, index, count, progress }) {
  const opacity = useTransform(
    progress,
    [index / count, (index + 1) / count],
    [0, 1],
  );

  return (
    <motion.div
      style={{ opacity }}
      className={`absolute inset-0 bg-background bg-gradient-to-r ${project.color} ${project.darkColor}`}
    />
  );
}

const PortfolioPage = () => {
  const t = useTranslations("Portfolio");
  const data = useTranslations("Data");
  const projectT = useTranslations("Project");
  const portfolios = getPortfolios(data);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const selectedProject = portfolios.find(
    (project) => project.slug === selectedSlug,
  );
  const ref = useRef();

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(portfolios.length / (portfolios.length + 1)) * 100}%`],
  );

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="relative"
        style={{ height: `${(portfolios.length + 2) * 100}vh` }}
        ref={ref}
      >
        {/* Hero Title */}
        <div className="flex h-[calc(100vh-6rem)] w-screen flex-col items-center justify-center gap-6 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
              {t("selected")}
            </span>
            <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-center text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {t("my")} <span className="text-gradient">{t("works")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="max-w-md text-center text-gray-500 dark:text-gray-400"
          >
            {t("hint")}
          </motion.p>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8"
          >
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

        {/* Horizontal Scroll Section */}
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-background"
          >
            {portfolios.map((item, index) => (
              <ProjectBackground
                key={item.id}
                project={item}
                index={index}
                count={portfolios.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
          <motion.div style={{ x }} className="relative flex">
            <div className="h-screen w-screen" />
            {portfolios.map((item) => (
              <article
                className="flex h-screen w-screen shrink-0 items-center justify-center px-4 py-6 sm:px-8 lg:px-12"
                key={item.id}
                aria-labelledby={`project-${item.slug}`}
              >
                <div className="grid w-full max-w-md gap-4 text-white lg:max-w-6xl lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-6">
                  <header className="min-w-0 lg:col-span-2">
                    <span className="text-xs uppercase tracking-[0.3em] opacity-70 sm:text-sm">
                      {t("project")} {String(item.id).padStart(2, "0")}
                    </span>
                    <h2
                      id={`project-${item.slug}`}
                      className="mt-2 text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl xl:text-5xl"
                    >
                      {item.title}
                    </h2>
                    {item.tags?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </header>

                  <ProjectGallery
                    project={item}
                    className="self-center rounded-2xl"
                    sizes="(min-width: 1280px) 582px, (min-width: 1024px) 50vw, (min-width: 640px) 448px, calc(100vw - 32px)"
                  />

                  <div className="flex min-w-0 flex-col justify-center gap-3 sm:gap-4">
                    {item.role && (
                      <p className="text-sm font-medium">
                        <span className="mr-2 opacity-70">
                          {projectT("role")}
                        </span>
                        {item.role}
                      </p>
                    )}
                    <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                      {item.summary || item.desc}
                    </p>
                    {item.previewFeatures?.length > 0 && (
                      <ul className="space-y-2 text-sm leading-relaxed text-white/95">
                        {item.previewFeatures.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/80"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setSelectedSlug(item.slug)}
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        {t("expand")}
                        <span className="sr-only"> {item.title}</span>
                      </button>
                      {item.githubLink && (
                        <a
                          href={item.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          {t("details")}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailsDialog
          key={selectedProject.slug}
          project={selectedProject}
          onClose={() => setSelectedSlug(null)}
        />
      )}

      {/* CTA Section */}
      <div className="flex h-screen w-screen flex-col items-center justify-center gap-6 px-4 text-center sm:gap-8 md:gap-12">
        <ScrollReveal variant="fadeUp">
          <div className="flex flex-col items-center gap-6">
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
              {t("interested")}
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-8xl">
              {t("collaborate")}{" "}
              <span className="text-gradient">{t("together")}</span>
            </h1>
          </div>
        </ScrollReveal>

        <div className="relative mt-8">
          <motion.svg
            animate={{ rotate: "360deg" }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 300 300"
            className="h-40 w-40 sm:h-56 sm:w-56 md:h-80 md:w-80 lg:h-[500px] lg:w-[500px]"
          >
            <defs>
              <path
                id="circlePath"
                d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
              />
            </defs>
            <text fill="currentColor">
              <textPath xlinkHref="#circlePath" className="text-xl">
                {t("circle")}
              </textPath>
            </text>
          </motion.svg>
          <Link
            className="absolute bottom-0 left-0 right-0 top-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-black text-xs font-semibold text-white transition-transform duration-300 hover:scale-110 dark:bg-white dark:text-black sm:h-16 sm:w-16 sm:text-sm md:h-20 md:w-20 md:text-base lg:h-28 lg:w-28"
            href="/contact"
          >
            {t("hire")}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPage;
