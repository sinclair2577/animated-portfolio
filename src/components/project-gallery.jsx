"use client";

import { assetPath } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const imageVariants = {
  enter: ({ direction, reducedMotion }) => ({
    x: reducedMotion ? 0 : direction * 48,
    opacity: 0,
  }),
  visible: { x: 0, opacity: 1 },
  exit: ({ direction, reducedMotion }) => ({
    x: reducedMotion ? 0 : direction * -48,
    opacity: 0,
  }),
};

export default function ProjectGallery({ project, className, sizes }) {
  const t = useTranslations("Project");
  const reducedMotion = useReducedMotion();
  const [slide, setSlide] = useState({ index: 0, direction: 1 });
  const images = project.gallery?.length
    ? project.gallery
    : project.img
      ? [project.img]
      : [];
  const imageIndex = slide.index % Math.max(1, images.length);
  const hasMultipleImages = images.length > 1;
  const animation = { direction: slide.direction, reducedMotion };

  function changeImage(direction) {
    setSlide(({ index }) => ({
      index: (index + direction + images.length) % images.length,
      direction,
    }));
  }

  return (
    <div
      role="group"
      aria-label={project.title}
      aria-roledescription={hasMultipleImages ? t("carousel") : undefined}
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-xl bg-black/10",
        className,
      )}
    >
      {images.length > 0 ? (
        <AnimatePresence initial={false} mode="wait" custom={animation}>
          <motion.div
            key={images[imageIndex]}
            custom={animation}
            variants={imageVariants}
            initial="enter"
            animate="visible"
            exit="exit"
            transition={{
              duration: reducedMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0"
          >
            <Image
              src={assetPath(images[imageIndex])}
              alt={t("screenshot", {
                title: project.title,
                number: imageIndex + 1,
              })}
              fill
              sizes={sizes}
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="flex h-full flex-col justify-center gap-4 rounded-xl border border-white/30 bg-black/20 p-5 sm:p-8">
          <p className="text-base font-semibold sm:text-xl">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack?.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white/20 px-3 py-1 text-xs sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {hasMultipleImages && (
        <>
          <motion.button
            type="button"
            onClick={() => changeImage(-1)}
            aria-label={t("previousImage")}
            style={{ y: "-50%" }}
            whileHover={reducedMotion ? undefined : { scale: 1.08 }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.16 }}
            className="absolute left-2 top-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white shadow-sm transition-colors hover:bg-black/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-3 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => changeImage(1)}
            aria-label={t("nextImage")}
            style={{ y: "-50%" }}
            whileHover={reducedMotion ? undefined : { scale: 1.08 }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            transition={{ duration: 0.16 }}
            className="absolute right-2 top-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white shadow-sm transition-colors hover:bg-black/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </motion.button>
          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs tabular-nums text-white"
          >
            <span className="sr-only">
              {t("screenshot", {
                title: project.title,
                number: imageIndex + 1,
              })}{" "}
            </span>
            {imageIndex + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}
