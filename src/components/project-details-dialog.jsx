"use client";

import ProjectGallery from "@/components/project-gallery";
import { ExternalLink, Github, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef } from "react";

export default function ProjectDetailsDialog({ project, onClose }) {
  const t = useTranslations("Project");
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflowY;
    const previousGutter = root.style.scrollbarGutter;

    root.style.scrollbarGutter = "stable";
    root.style.overflowY = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      root.style.overflowY = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current.close();
      }}
      className="fixed inset-0 m-auto h-[100dvh] max-h-[100dvh] w-full max-w-none overflow-hidden border-0 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:flex-col dark:text-gray-100 sm:h-auto sm:max-h-[90dvh] sm:w-[calc(100%_-_3rem)] sm:max-w-5xl sm:rounded-2xl"
    >
      <header className="flex shrink-0 items-start justify-between gap-4 border-b border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 sm:px-8 sm:py-6">
        <div className="min-w-0">
          <h2 id={titleId} className="text-xl font-bold sm:text-2xl">
            {project.title}
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {project.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label={t("closeDetails")}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="min-h-0 space-y-8 overflow-y-auto overscroll-contain bg-white p-5 dark:bg-gray-950 sm:p-8">
        <section>
          <h3 className="mb-3 text-lg font-semibold">{t("overview")}</h3>
          <p className="leading-relaxed text-gray-600 dark:text-gray-300">
            {project.desc}
          </p>
          {project.role && (
            <dl className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              <dt className="font-semibold">{t("role")}</dt>
              <dd className="text-gray-600 dark:text-gray-300">
                {project.role}
              </dd>
            </dl>
          )}
        </section>

        {project.highlights?.length > 0 && (
          <dl className="grid gap-3 sm:grid-cols-3">
            {project.highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900"
              >
                <dt className="text-sm text-gray-500 dark:text-gray-400">
                  {highlight.label}
                </dt>
                <dd className="mt-2 font-semibold">{highlight.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.techStack?.length > 0 && (
          <section>
            <h3 className="mb-3 text-lg font-semibold">{t("stack")}</h3>
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-gray-100 px-3 py-1.5 text-sm dark:bg-gray-800"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.features?.length > 0 && (
          <section>
            <h3 className="mb-3 text-lg font-semibold">{t("features")}</h3>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed text-gray-600 marker:text-blue-500 dark:text-gray-300">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {project.challenges && (
            <section className="rounded-xl bg-gray-50 p-5 dark:bg-gray-900">
              <h3 className="mb-3 text-lg font-semibold">{t("challenges")}</h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-300">
                {project.challenges}
              </p>
            </section>
          )}
          {project.outcomes && (
            <section className="rounded-xl bg-gray-50 p-5 dark:bg-gray-900">
              <h3 className="mb-3 text-lg font-semibold">{t("outcomes")}</h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-300">
                {project.outcomes}
              </p>
            </section>
          )}
        </div>

        {(project.gallery?.length > 0 || project.img) && (
          <section>
            <h3 className="mb-3 text-lg font-semibold">{t("gallery")}</h3>
            <ProjectGallery
              project={project}
              sizes="(min-width: 1024px) 960px, (min-width: 640px) calc(100vw - 112px), calc(100vw - 40px)"
            />
          </section>
        )}

        {(project.githubLink || project.demoLink) && (
          <footer className="flex flex-wrap gap-3 border-t border-gray-200 pt-6 dark:border-gray-800">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t("source")}
              </a>
            )}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t("demo")}
              </a>
            )}
          </footer>
        )}
      </div>
    </dialog>
  );
}
