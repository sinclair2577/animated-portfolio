"use client";
import { useTranslations } from "next-intl";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations";
import Brain from "@/components/brain";
import { getExperiences, skills } from "@/data/index";
import { motion, useInView, useScroll } from "motion/react";
import { useRef } from "react";

const faqAnswerTags = {
  p: (chunks) => <p>{chunks}</p>,
  strong: (chunks) => <strong>{chunks}</strong>,
  em: (chunks) => <em>{chunks}</em>,
  ul: (chunks) => <ul className="list-disc space-y-1 pl-5">{chunks}</ul>,
  ol: (chunks) => <ol className="list-decimal space-y-1 pl-5">{chunks}</ol>,
  li: (chunks) => <li>{chunks}</li>,
  br: () => <br />,
};

const AboutPage = () => {
  const t = useTranslations("About");
  const data = useTranslations("Data");
  const experiences = getExperiences(data);
  const containerRef = useRef();
  const skillsRef = useRef();
  const expRef = useRef();
  const { scrollYProgress } = useScroll({ container: containerRef });
  const isExpInView = useInView(expRef, { once: true });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-[calc(100vh-6rem)]"
    >
      {/* Container */}
      <div
        className="scrollbar-hide h-full w-full overflow-scroll lg:flex"
        ref={containerRef}
      >
        {/* Text Container */}
        <div className="flex flex-col gap-24 p-4 sm:p-8 md:gap-32 md:p-12 lg:w-2/3 lg:gap-48 lg:p-20 lg:pr-0 xl:w-1/2 xl:gap-64 xl:p-24 2xl:gap-72">
          {/* Biography */}
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div className="flex flex-col justify-center gap-8">
              {/* Section Label */}
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  {t("label")}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t("biographyTitle")}
              </h1>

              <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
                {t.rich("biography", {
                  name: (chunks) => (
                    <strong className="text-black dark:text-white">
                      {chunks}
                    </strong>
                  ),
                  school: (chunks) => (
                    <strong className="text-black dark:text-white">
                      {chunks}
                    </strong>
                  ),
                })}
              </p>

              <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
                {t("experienceDescription")}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {t.raw("highlights").map((highlight) => (
                  <div
                    key={highlight.label}
                    className="glass rounded-xl p-4 text-center last:col-span-2 sm:last:col-span-1"
                  >
                    <div className="text-gradient text-2xl font-bold sm:text-3xl">
                      {highlight.value}
                    </div>
                    <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                      {highlight.label}
                    </div>
                  </div>
                ))}
              </div>

              <span className="border-l-2 border-purple-500 pl-4 italic text-gray-500 dark:text-gray-400">
                {t("motto")}
              </span>

              {/* <div className="self-end">
                <Image
                  src={assetPath("/sinclair.svg")}
                  width={160}
                  height={160}
                  alt={t("signature")}
                />
              </div> */}
            </div>
          </ScrollReveal>

          {/* Education */}
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="flex flex-col justify-center gap-8">
              <div className="flex items-center gap-4">
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  {t("educationLabel")}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t("educationTitle")}
              </h1>

              <div className="glass card-hover rounded-xl p-6">
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-bold sm:text-xl">
                    {t("university")}
                  </h3>
                  <span className="text-sm font-semibold text-purple-500">
                    {t.raw("educationItems")[0].date}
                  </span>
                </div>
                <p className="mb-3 font-medium text-gray-600 dark:text-gray-300">
                  {t.raw("educationItems")[0].degree}
                </p>
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-medium text-gray-600 dark:text-gray-300">
                    {t.raw("educationItems")[1].degree}
                  </p>
                  <span className="text-sm font-semibold text-purple-500">
                    {t.raw("educationItems")[1].date}
                  </span>
                </div>
                <div className="divider-animated my-4" />
                <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                  <p>
                    {t("research")} <em>{t("researchTitle")}</em>
                  </p>
                  <p>{t("patent")}</p>
                  <p>{t("awards")}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Skills */}
          <div className="flex flex-col justify-center gap-8">
            <ScrollReveal variant="fadeLeft">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  {t("stack")}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t("skills")}
              </h1>
            </ScrollReveal>

            <StaggerContainer
              className="flex flex-wrap gap-3"
              staggerDelay={0.06}
              ref={skillsRef}
            >
              {skills.map((skill) => (
                <StaggerItem key={skill.title}>
                  <div className="flex cursor-pointer items-center gap-2 rounded-full bg-black px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white hover:shadow-lg dark:bg-white dark:text-black dark:hover:text-white sm:text-base">
                    <span className="text-lg sm:text-xl">{skill.icon}</span>
                    <span>{skill.title}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <ScrollReveal variant="fadeUp" delay={0.2}>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.raw("skillGroups").map((group) => (
                  <div key={group.title} className="glass rounded-xl p-5">
                    <h4 className="mb-3 text-sm font-bold tracking-wider text-purple-500">
                      {group.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {group.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <motion.svg
              initial={{ opacity: 0.2, y: 0 }}
              animate={{ opacity: 1, y: "10px" }}
              transition={{ repeat: Infinity, duration: 3 }}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width={50}
              height={50}
              className="dark:fill-white"
            >
              <path
                d="M5 15C5 16.8565 5.73754 18.6371 7.05029 19.9498C8.36305 21.2626 10.1435 21.9999 12 21.9999C13.8565 21.9999 15.637 21.2626 16.9498 19.9498C18.2625 18.6371 19 16.8565 19 15V9C19 7.14348 18.2625 5.36305 16.9498 4.05029C15.637 2.73754 13.8565 2 12 2C10.1435 2 8.36305 2.73754 7.05029 4.05029C5.73754 5.36305 5 7.14348 5 9V15Z"
                stroke="#000000"
                strokeWidth="1"
              />
              <path d="M12 6V14" stroke="#000000" strokeWidth="1" />
              <path d="M15 11L12 14L9 11" stroke="#000000" strokeWidth="1" />
            </motion.svg>
          </div>

          {/* Experience */}
          <div className="flex flex-col gap-8">
            <ScrollReveal variant="fadeLeft">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
                  {t("history")}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {t("experience")}
              </h1>
            </ScrollReveal>

            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isExpInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              ref={expRef}
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isExpInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="grid grid-cols-[2px_minmax(0,1fr)] gap-5 pb-8"
                >
                  <div className="relative bg-gradient-to-b from-purple-500 to-blue-500">
                    <div className="absolute -left-[7px] top-6 h-4 w-4 rounded-full bg-white ring-4 ring-purple-500" />
                  </div>
                  <div className="glass card-hover rounded-xl p-5">
                    <h3 className="text-base font-semibold lg:text-lg">
                      {exp.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium text-purple-500">
                      {exp.company}
                    </p>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {exp.date}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 lg:text-base">
                      {exp.desc}
                    </p>
                    <p className="mt-4 break-words text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                      {exp.tech}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <section
            className="flex flex-col gap-6 pb-24"
            aria-labelledby="personal-qa"
          >
            <h2
              id="personal-qa"
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {t("faqTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {t("faqIntro")}
            </p>
            <div className="space-y-4">
              {t.raw("faqItems").map((item, index) => (
                <details key={item.question} className="glass rounded-xl p-5">
                  <summary className="cursor-pointer text-base font-semibold">
                    {item.question}
                  </summary>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
                    {t.rich(`faqItems.${index}.answer`, faqAnswerTags)}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* SVG Container */}
        <div className="sticky top-0 z-30 hidden w-1/3 lg:block xl:w-1/2">
          <Brain scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
