import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  GraduationCap,
  MessageCircleQuestion,
  Sparkles,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  SiFastapi,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import InlineDetails from "./inline-details";
import styles from "./studio.module.css";

const technologies = [
  ["React", SiReact],
  ["TypeScript", SiTypescript],
  ["Next.js", SiNextdotjs],
  ["Tailwind CSS", SiTailwindcss],
  ["Vercel AI SDK", SiVercel],
  ["FastAPI", SiFastapi],
  ["PostgreSQL", SiPostgresql],
  ["Redis", SiRedis],
];

const faqTags = {
  p: (text) => <p>{text}</p>,
  strong: (text) => <strong>{text}</strong>,
  em: (text) => <em>{text}</em>,
  ul: (text) => <ul className="list-disc pl-5">{text}</ul>,
  ol: (text) => <ol className="list-decimal pl-5">{text}</ol>,
  li: (text) => <li>{text}</li>,
  br: () => <br />,
};

function WorkHistory({ experiences }) {
  const about = useTranslations("About");

  return (
    <InlineDetails title={about("history")} icon={BriefcaseBusiness}>
      <p className={styles.aboutLead}>{about("experienceDescription")}</p>
      <ol className={styles.workTimeline}>
        {experiences.map(({ title, company, date, desc, tech }) => (
          <li key={date}>
            <article className={styles.aboutCard}>
              <header className={styles.workHeader}>
                <span className={styles.period}>{date}</span>
                <h4>{company}</h4>
                <p className={styles.workRole}>{title}</p>
              </header>
              <p>{desc}</p>
              {tech && (
                <ul className={styles.technologies} aria-label={about("stack")}>
                  {tech.split(" + ").map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </InlineDetails>
  );
}

function Education() {
  const about = useTranslations("About");
  const t = useTranslations("Studio");

  return (
    <InlineDetails title={about("educationLabel")} icon={GraduationCap}>
      <section className={styles.aboutCard}>
        <h4 className={styles.aboutCardTitle}>
          <GraduationCap size={16} aria-hidden="true" /> {about("university")}
        </h4>
        <dl className={styles.degreeList}>
          {about.raw("educationItems").map(({ degree, date }) => (
            <div key={date}>
              <dt>{degree}</dt>
              <dd className={styles.period}>{date}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.aboutCard}>
        <h4 className={styles.aboutCardTitle}>
          <BookOpen size={16} aria-hidden="true" /> {about("research")}
        </h4>
        <ul className={styles.researchList}>
          <li>{about("researchTitle")}</li>
          <li>{about("patent")}</li>
        </ul>
      </section>
      <section className={styles.aboutCard}>
        <h4 className={styles.aboutCardTitle}>
          <Award size={16} aria-hidden="true" /> {t("credentials")}
        </h4>
        <p>{about("awards")}</p>
      </section>
    </InlineDetails>
  );
}

function Questions() {
  const about = useTranslations("About");

  return (
    <InlineDetails title={about("faqTitle")} icon={MessageCircleQuestion}>
      <p className={styles.aboutLead}>{about("faqIntro")}</p>
      <div className={styles.questions}>
        {about.raw("faqItems").map(({ question }, index) => (
          <details key={index} className={styles.question}>
            <summary>
              <span>{question}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className={styles.answer}>
              {about.rich("faqItems." + index + ".answer", faqTags)}
            </div>
          </details>
        ))}
      </div>
    </InlineDetails>
  );
}

export default function StudioAbout({ experiences, reducedMotion }) {
  const t = useTranslations("Studio");
  const about = useTranslations("About");
  const home = useTranslations("Home");

  return (
    <div className={styles.blocks}>
      <div className={styles.profile}>
        <h3>Sinclair</h3>
        <p>{home("role")}</p>
      </div>
      <div className={styles.bio}>
        <p>
          {about.rich("biography", {
            name: (text) => <strong>{text}</strong>,
            school: (text) => text,
          })}
        </p>
        <p>{t("experience")}</p>
      </div>
      <dl className={styles.facts}>
        {about.raw("highlights").map(({ value, label }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className={styles.subsection}>
        <h3>{t("technologies")}</h3>
        <ul className={styles.techTiles}>
          {technologies.map(([name, Icon]) => (
            <motion.li
              key={name}
              whileHover={reducedMotion ? undefined : { y: -4, scale: 1.025 }}
              transition={{ type: "spring", stiffness: 360, damping: 23 }}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{name}</span>
            </motion.li>
          ))}
        </ul>
      </section>
      <section className={styles.subsection}>
        <h3>{t("currentFocus")}</h3>
        <ul className={styles.focusList}>
          <li>
            <Sparkles size={17} aria-hidden="true" /> {t("focusAgents")}
          </li>
          <li>
            <Workflow size={17} aria-hidden="true" /> {t("focusDelivery")}
          </li>
        </ul>
      </section>
      <div className={styles.subsection}>
        <WorkHistory experiences={experiences} />
        <Education />
        <Questions />
      </div>
    </div>
  );
}
