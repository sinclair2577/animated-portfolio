import LanguageSwitcher from "@/components/language-switcher";
import { contactEmail, githubProfile } from "@/data/contact";
import { Link } from "@/i18n/navigation";
import { assetPath } from "@/lib/paths";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Mail,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./studio.module.css";

const aboutTechnologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Vercel AI SDK",
  "FastAPI",
  "PostgreSQL",
  "Redis",
];

function Technologies({ values }) {
  return (
    <ul className={styles.technologies}>
      {values.map((value) => (
        <li key={value}>{value}</li>
      ))}
    </ul>
  );
}

function AboutContent() {
  const t = useTranslations("Studio");
  const about = useTranslations("About");
  const home = useTranslations("Home");
  const highlights = about.raw("highlights");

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
        {highlights.map(({ value, label }) => (
          <div key={label} className={styles.fact}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.subsection}>
        <h3>{t("technologies")}</h3>
        <Technologies values={aboutTechnologies} />
      </div>
      <div className={styles.subsection}>
        <h3>{t("currentFocus")}</h3>
        <ul className={styles.focusList}>
          <li>
            <Sparkles aria-hidden="true" size={17} /> {t("focusAgents")}
          </li>
          <li>
            <Workflow aria-hidden="true" size={17} /> {t("focusDelivery")}
          </li>
        </ul>
      </div>
      <Link href="/about" prefetch={false} className={styles.primaryAction}>
        {t("fullAbout")} <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function ProjectCard({ project }) {
  const t = useTranslations("Studio");
  const projectT = useTranslations("Project");
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const primary = project.technologies.slice(0, 4);
  const remaining = project.technologies.slice(4);
  const hasDetails = project.features.length > 0 || remaining.length > 0;

  return (
    <article className={styles.project}>
      <div className={styles.projectCover}>
        {project.img && !imageFailed ? (
          <Image
            src={assetPath(project.img)}
            alt=""
            fill
            sizes="(max-width: 959px) calc(100vw - 100px), 350px"
            className="object-cover object-top"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className={styles.coverFallback} aria-hidden="true">
            {project.title}
          </div>
        )}
      </div>
      <div className={styles.projectBody}>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.role && (
          <div className={styles.projectRole}>
            <span>{projectT("role")}</span>
            <strong>{project.role}</strong>
          </div>
        )}
        {primary.length > 0 && <Technologies values={primary} />}
      </div>
      {hasDetails && (
        <>
          <button
            type="button"
            className={styles.disclosure}
            aria-label={t("projectDetailsLabel", { project: project.title })}
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded((old) => !old)}
          >
            {t("projectDetails")}
            <ChevronDown size={17} aria-hidden="true" />
          </button>
          <div
            id={id}
            className={styles.details}
            aria-hidden={!expanded}
            data-expanded={expanded}
          >
            <div>
              <div className={styles.detailsInner}>
                {project.features.length > 0 && (
                  <ul className={styles.projectFeatures}>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                )}
                {remaining.length > 0 && <Technologies values={remaining} />}
              </div>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

function ProjectsContent({ projects }) {
  const t = useTranslations("Studio");
  if (!projects.length) return <p>{t("projectsEmpty")}</p>;

  return (
    <div className={styles.blocks}>
      <p>{t("projectsIntro")}</p>
      <div className={styles.projects}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

async function copyText(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = value;
    field.readOnly = true;
    field.style.cssText =
      "position:fixed;left:0;top:0;opacity:0;pointer-events:none";
    // A fallback field needs to stay inside the modal's focus boundary.
    (button.closest("[role=dialog],dialog") || document.body).appendChild(
      field,
    );
    try {
      field.focus({ preventScroll: true });
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (button.isConnected) button.focus({ preventScroll: true });
    }
  }
}

function ContactContent() {
  const t = useTranslations("Studio");
  const [pending, setPending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  async function copyAddress(event) {
    if (pending) return;
    const button = event.currentTarget;
    timers.current.forEach(window.clearTimeout);
    setPending(true);
    setNotice(null);
    const success = await copyText(contactEmail, button);
    if (!button.isConnected) return;
    setPending(false);
    setCopied(success);
    setNotice(success ? "copied" : "copyFailed");
    if (success) {
      timers.current = [
        window.setTimeout(() => setCopied(false), 1600),
        window.setTimeout(() => setNotice(null), 1800),
      ];
    }
  }

  return (
    <div className={styles.blocks}>
      <p>{t("contactIntro")}</p>
      <div className={styles.contactRows}>
        <div className={styles.contactRow}>
          <span className={styles.contactIcon}>
            <Mail aria-hidden="true" size={19} />
          </span>
          <div className={styles.contactValue}>
            <strong>{t("email")}</strong>
            <span>{contactEmail}</span>
          </div>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={t("copy")}
            aria-disabled={pending || undefined}
            onClick={copyAddress}
          >
            {copied ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Copy size={17} aria-hidden="true" />
            )}
          </button>
        </div>
        <div className={styles.contactRow}>
          <span className={styles.contactIcon}>
            <Github aria-hidden="true" size={19} />
          </span>
          <div className={styles.contactValue}>
            <strong>GitHub</strong>
            <span>{githubProfile.replace("https://", "")}</span>
          </div>
          <a
            className={styles.iconButton}
            aria-label={t("githubLink")}
            href={githubProfile}
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div role="status" className={styles.copyStatus}>
        {notice && <p data-success={notice === "copied"}>{t(notice)}</p>}
      </div>
      <div className={styles.contactActions}>
        <a className={styles.primaryAction} href={"mailto:" + contactEmail}>
          <Mail size={17} aria-hidden="true" /> {t("writeEmail")}
        </a>
        <Link
          className={styles.secondaryAction}
          href="/contact"
          prefetch={false}
        >
          {t("contactForm")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function wrapSheetFocus(event) {
  if (event.key !== "Tab") return;

  const stops = Array.from(
    event.currentTarget.querySelectorAll("a[href], button:not(:disabled)"),
  );
  const first = stops[0];
  const last = stops[stops.length - 1];
  const current = document.activeElement;
  const edge = event.shiftKey ? first : last;
  if (stops.includes(current) && current !== edge) return;

  event.preventDefault();
  (event.shiftKey ? last : first)?.focus();
}

export default function StudioPanel({
  section,
  projects,
  mobile,
  reducedMotion,
  visible,
  previous,
  next,
  onSelect,
  onClose,
  onClosed,
  themeSwitch,
}) {
  const t = useTranslations("Studio");
  const dialog = useRef(null);
  const heading = useRef(null);
  const content = useRef(null);

  useEffect(() => {
    if (mobile && !dialog.current.open) dialog.current.showModal();
  }, [mobile]);

  useEffect(() => {
    if (!visible) return;
    content.current.scrollTop = 0;
    heading.current.focus({ preventScroll: true });
  }, [section, visible]);

  const offset = reducedMotion ? 0 : "100%";
  const Panel = mobile ? motion.dialog : motion.aside;
  return (
    <Panel
      id="studio-panel"
      ref={mobile ? dialog : undefined}
      role={mobile ? undefined : "dialog"}
      aria-labelledby="studio-panel-heading"
      className={
        styles.panel +
        " " +
        (mobile
          ? styles.sheet + " " + styles.sheetGeometry
          : styles.sidebarGeometry)
      }
      data-section={section}
      data-open={visible}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {
          opacity: 0,
          x: mobile ? 0 : offset,
          y: mobile ? offset : 0,
          transition: { duration: reducedMotion ? 0.12 : 0.3, ease: "easeIn" },
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: reducedMotion ? 0.12 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      onAnimationComplete={(variant) => {
        if (variant === "hidden" && !visible) onClosed();
      }}
      onKeyDown={mobile ? wrapSheetFocus : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={
        mobile
          ? (event) => {
              if (event.target !== event.currentTarget) return;
              const { left, right, top, bottom } =
                event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < left ||
                event.clientX > right ||
                event.clientY < top ||
                event.clientY > bottom
              )
                onClose();
            }
          : undefined
      }
    >
      {mobile && (
        <button
          type="button"
          className={styles.handle}
          aria-label={t("close")}
          onClick={onClose}
        >
          <span aria-hidden="true" />
        </button>
      )}
      <header className={styles.panelHeader}>
        <div className="min-w-0">
          <p className={styles.eyebrow}>
            {t(section + "Eyebrow", { count: projects.length })}
          </p>
          <h2 ref={heading} id="studio-panel-heading" tabIndex={-1}>
            {t(section + "Title")}
          </h2>
        </div>
        <div className={styles.panelTools}>
          {mobile && (
            <>
              <LanguageSwitcher className={styles.language} />
              {themeSwitch}
            </>
          )}
          <button
            type="button"
            className={styles.iconButton}
            aria-label={t("close")}
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div ref={content} className={styles.panelContent} key={section}>
        {section === "about" && <AboutContent />}
        {section === "projects" && <ProjectsContent projects={projects} />}
        {section === "contact" && <ContactContent />}
      </div>
      <footer className={styles.panelFooter}>
        <button
          type="button"
          aria-label={t("previous", { section: t(previous) })}
          onClick={() => onSelect(previous)}
        >
          <ArrowLeft size={17} aria-hidden="true" /> {t(previous)}
        </button>
        <button
          type="button"
          aria-label={t("next", { section: t(next) })}
          onClick={() => onSelect(next)}
        >
          {t(next)} <ArrowRight size={17} aria-hidden="true" />
        </button>
      </footer>
    </Panel>
  );
}
