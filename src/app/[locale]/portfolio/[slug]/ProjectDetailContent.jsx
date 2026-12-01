"use client";
import { useTranslations } from "next-intl";
import ProjectGallery from "@/components/project-gallery";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ExternalLink, Github, Code, Zap } from "lucide-react";
import { portfolios } from "@/data/index";

const ProjectDetailContent = ({ project }) => {
  const t = useTranslations("Project");

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <p className="text-gray-500">{t("loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div
        className={`relative h-[calc(100vh-6rem)] overflow-hidden bg-gradient-to-r ${project.color} ${project.darkColor}`}
      >
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-black/10 blur-3xl dark:bg-white/10" />
          <div className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-black/10 blur-3xl dark:bg-white/10" />
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/20 dark:border-white/10" />
          <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 dark:border-white/5" />
        </div>

        <motion.div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-block rounded-full bg-black/20 px-4 py-1 text-sm tracking-wider text-black backdrop-blur-sm dark:bg-white/20 dark:text-white"
          >
            {t("project")} {String(project.id).padStart(2, "0")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 text-center text-4xl font-bold text-black dark:text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl text-center text-lg text-black opacity-90 dark:text-white sm:text-xl md:text-2xl"
          >
            {project.subtitle}
          </motion.p>
        </motion.div>

        {/* Back Button */}
        <Link
          href="/portfolio"
          className="absolute left-4 top-16 z-10 flex items-center gap-2 text-black/80 transition-colors hover:text-black dark:text-white/80 dark:hover:text-white sm:left-8 sm:top-20"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Project Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 flex flex-wrap gap-4"
        >
          {project.demoLink && (
            <Link
              href={project.demoLink}
              target="_blank"
              className="flex items-center gap-2 rounded-full bg-black px-6 py-3 font-medium text-white transition-transform hover:scale-105 dark:bg-white dark:text-black"
            >
              <ExternalLink className="h-4 w-4" />
              {t("demo")}
            </Link>
          )}
          {project.githubLink && (
            <Link
              href={project.githubLink}
              target="_blank"
              className="flex items-center gap-2 rounded-full border-2 border-gray-300 px-6 py-3 font-medium transition-colors hover:border-black dark:border-gray-700 dark:hover:border-white"
            >
              <Github className="h-4 w-4" />
              {t("source")}
            </Link>
          )}
        </motion.div>

        {/* Highlights */}
        {project.highlights && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-3"
          >
            {project.highlights.map((highlight, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gray-100 p-4 text-center dark:bg-gray-900 sm:p-6"
              >
                <div className="mb-2 text-2xl font-bold sm:text-3xl">
                  {highlight.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                  {highlight.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Project Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-12"
        >
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            {t("overview")}
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              {project.desc}
            </p>
          </div>
        </motion.div>

        {/* Tech Stack */}
        {project.techStack && project.techStack.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-12"
          >
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
              {t("stack")}
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium dark:bg-gray-900"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-12"
          >
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
              {t("features")}
            </h2>
            <div className="space-y-4">
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
                    {index + 1}
                  </div>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Challenges & Outcomes */}
        {(project.challenges || project.outcomes) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mb-12"
          >
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
              {t("results")}
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {project.challenges && (
                <div className="rounded-2xl bg-gray-100 p-6 dark:bg-gray-900">
                  <div className="mb-4 flex items-center gap-2">
                    <Code className="h-6 w-6" />
                    <h3 className="text-xl font-semibold">{t("challenges")}</h3>
                  </div>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    {project.challenges}
                  </p>
                </div>
              )}
              {project.outcomes && (
                <div className="rounded-2xl bg-gray-100 p-6 dark:bg-gray-900">
                  <div className="mb-4 flex items-center gap-2">
                    <Zap className="h-6 w-6" />
                    <h3 className="text-xl font-semibold">{t("outcomes")}</h3>
                  </div>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    {project.outcomes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Gallery */}
        {(project.gallery?.length > 0 || project.img) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mb-12"
          >
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
              {t("gallery")}
            </h2>
            <ProjectGallery
              key={project.slug}
              project={project}
              className="rounded-2xl"
              sizes="(min-width: 1152px) 1088px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            />
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex items-center justify-between border-t border-gray-200 pt-8 dark:border-gray-800"
        >
          <Link
            href="/portfolio"
            className="flex items-center gap-2 text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("all")}
          </Link>

          {project.id < portfolios.length && (
            <Link
              href={`/portfolio/${portfolios[project.id]?.slug}`}
              className="flex items-center gap-2 text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
            >
              {t("next")}
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </Link>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetailContent;
