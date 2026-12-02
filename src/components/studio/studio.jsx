"use client";

import LanguageSwitcher from "@/components/language-switcher";
import { useRouteTransitionComplete } from "@/components/transitionProvider";
import { Link } from "@/i18n/navigation";
import { assetPath } from "@/lib/paths";
import { useMediaQuery } from "@/lib/use-media-query";
import {
  ArrowLeft,
  Mail,
  Monitor,
  Moon,
  MousePointer2,
  Sun,
  UserRound,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import StudioPanel from "./studio-panel";
import styles from "./studio.module.css";

function UnavailableScene({ onStatus }) {
  useEffect(() => onStatus("unavailable"), [onStatus]);
  return null;
}

const StudioCanvas = dynamic(
  () => import("./studio-canvas").catch(() => ({ default: UnavailableScene })),
  { ssr: false, loading: () => null },
);

const sections = [
  { id: "about", icon: UserRound },
  { id: "projects", icon: Monitor },
  { id: "contact", icon: Mail },
];
const panelChangeEvent = "studio-panel-change";
const panelDelay = 350;
const roomOverview = { focus: null, panel: null };

function subscribeToSection(listener) {
  const events = ["hashchange", "popstate", panelChangeEvent];
  events.forEach((event) => window.addEventListener(event, listener));
  return () =>
    events.forEach((event) => window.removeEventListener(event, listener));
}

function readSection() {
  return (
    sections.find(({ id }) => window.location.hash === "#/" + id)?.id ?? null
  );
}

function showSection(section) {
  if (readSection() === section) return;
  const { pathname, search } = window.location;
  window.history.pushState(
    window.history.state,
    "",
    pathname + search + (section ? "#/" + section : ""),
  );
  window.dispatchEvent(new Event(panelChangeEvent));
}

const serverSection = () => null;

function ThemeSwitch({ night, onToggle, highlight }) {
  const t = useTranslations("Studio");

  return (
    <button
      type="button"
      className={styles.theme}
      role="switch"
      aria-label={t(night ? "switchToDay" : "switchToNight")}
      aria-checked={night}
      onClick={onToggle}
      {...highlight}
    >
      <span className={styles.thumb} aria-hidden="true">
        <Sun size={15} />
        <Moon size={15} />
      </span>
    </button>
  );
}

export default function Studio({ projects }) {
  const t = useTranslations("Studio");
  const home = useTranslations("Home");
  const maskComplete = useRouteTransitionComplete();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const night = mounted && resolvedTheme === "dark";
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 959px)");
  const requested = useSyncExternalStore(
    subscribeToSection,
    readSection,
    serverSection,
  );
  const [selection, setSelection] = useState(roomOverview);
  const [status, setStatus] = useState("loading");
  const [entrance, setEntrance] = useState("waiting");
  const [hasExplored, setHasExplored] = useState(false);
  const [userSelected, setUserSelected] = useState(false);
  const [pointerObject, setPointerObject] = useState(null);
  const [hoveredControl, setHoveredControl] = useState(null);
  const [focusedControl, setFocusedControl] = useState(null);
  const buttons = useRef({});
  const homeFrame = useRef(null);
  const panelBounds = useRef(null);
  const returnFocus = useRef(null);

  const sceneReady = status === "ready";
  const entranceDone = entrance === "done" || reducedMotion;
  const active =
    entranceDone || userSelected || status === "unavailable" ? requested : null;
  const { focus, panel } = selection;
  const panelVisible = Boolean(active && panel);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!active) {
      setSelection((current) => (current.panel ? current : roomOverview));
      return;
    }

    if (!sceneReady || !entranceDone || reducedMotion) {
      setSelection({ focus: active, panel: active });
      return;
    }

    setSelection((current) =>
      current.focus === active ? current : { ...current, focus: active },
    );
    const delay = window.setTimeout(() => {
      if (readSection() === active)
        setSelection({ focus: active, panel: active });
    }, panelDelay);
    return () => window.clearTimeout(delay);
  }, [active, sceneReady, entranceDone, reducedMotion]);

  useEffect(() => {
    if (panel) {
      returnFocus.current = panel;
      setHasExplored(true);
    } else if (returnFocus.current) {
      buttons.current[returnFocus.current]?.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [panel]);

  const closePanel = useCallback(() => showSection(null), []);
  const panelClosed = useCallback(() => {
    if (!readSection()) setSelection(roomOverview);
  }, []);
  const select = useCallback((section) => {
    setUserSelected(true);
    showSection(section);
  }, []);

  const toggleNight = useCallback(
    () => setTheme(night ? "light" : "dark"),
    [night, setTheme],
  );

  useEffect(() => {
    if (!requested || (mobile && panel)) return;
    function dismiss(event) {
      if (event.key === "Escape" && !event.defaultPrevented) closePanel();
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [requested, closePanel, mobile, panel]);

  const chooseObject = useCallback(
    (object) => {
      if (object === "lamp") toggleNight();
      else if (object === "floor") closePanel();
      else select(object);
    },
    [closePanel, select, toggleNight],
  );

  function highlight(id) {
    return {
      onPointerEnter: (event) => {
        if (event.pointerType !== "touch") setHoveredControl(id);
      },
      onPointerLeave: () =>
        setHoveredControl((current) => (current === id ? null : current)),
      onFocus: () => setFocusedControl(id),
      onBlur: () =>
        setFocusedControl((current) => (current === id ? null : current)),
    };
  }

  const index = sections.findIndex(({ id }) => id === panel);
  const highlighted = hoveredControl ?? pointerObject ?? focusedControl;
  const labels = {
    about: t("aboutTitle"),
    projects: t("projects"),
    contact: t("contact"),
    lamp: t(night ? "switchToDay" : "switchToNight"),
  };

  return (
    <main
      className={styles.studio}
      data-focus={focus || undefined}
      data-scene={status}
      data-entrance={reducedMotion ? "done" : entrance}
    >
      <div ref={homeFrame} className={styles.homeFrame} aria-hidden="true" />
      <div
        ref={panelBounds}
        className={
          styles.panelBounds +
          " " +
          (mobile ? styles.sheetGeometry : styles.sidebarGeometry)
        }
        aria-hidden="true"
      />

      {(!sceneReady || !maskComplete) && (
        <div
          className={styles.preview}
          role="img"
          aria-label={t("previewAlt")}
          style={{
            "--preview-day":
              "url(" + assetPath("/asserts/img/studio/day.webp") + ")",
            "--preview-night":
              "url(" + assetPath("/asserts/img/studio/night.webp") + ")",
          }}
        />
      )}
      {mounted && resolvedTheme !== undefined && (
        <StudioCanvas
          homeFrame={homeFrame}
          panelBounds={panelBounds}
          focus={focus}
          mobile={mobile}
          highlighted={sceneReady ? highlighted : null}
          labels={labels}
          night={night}
          reducedMotion={reducedMotion}
          enter={maskComplete && sceneReady}
          onStatus={setStatus}
          onEntrance={setEntrance}
          onHover={setPointerObject}
          onSelect={chooseObject}
        />
      )}

      <header className={styles.header}>
        <div className={styles.identity}>
          <h1>Sinclair</h1>
          <p>{home("role")}</p>
          <Link href="/" className={styles.back}>
            <ArrowLeft size={15} aria-hidden="true" /> {t("home")}
          </Link>
        </div>
        <div className={styles.headerControls}>
          <nav className={styles.controls} aria-label={t("sections")}>
            {sections.map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                ref={(element) => {
                  buttons.current[id] = element;
                }}
                aria-expanded={panelVisible && panel === id}
                aria-pressed={requested === id}
                aria-controls={panel === id ? "studio-panel" : undefined}
                aria-haspopup="dialog"
                onClick={() => select(id)}
                {...highlight(id)}
              >
                <Icon size={17} aria-hidden="true" /> {t(id)}
              </button>
            ))}
          </nav>
          <div className={styles.utilities}>
            <LanguageSwitcher className={styles.language} />
            <ThemeSwitch
              night={night}
              onToggle={toggleNight}
              highlight={highlight("lamp")}
            />
          </div>
        </div>
      </header>

      {!focus && (
        <section className={styles.intro} aria-labelledby="studio-intro-title">
          <p className={styles.eyebrow}>{t("identity")}</p>
          <h2 id="studio-intro-title">{t("introTitle")}</h2>
          <p>{t("intro")}</p>
          <p className={styles.introHint}>{t("hint")}</p>
        </section>
      )}

      {status !== "ready" ? (
        <p className={styles.sceneStatus} role="status">
          {t(status === "unavailable" ? "fallback" : "loading")}
        </p>
      ) : (
        !hasExplored && (
          <>
            <p className={styles.hint}>
              <MousePointer2 aria-hidden="true" size={15} /> {t("pointerHint")}
            </p>
            <p className={styles.tapHint}>{t("tapHint")}</p>
          </>
        )
      )}

      {panel && (
        <StudioPanel
          key={mobile ? "sheet" : "sidebar"}
          section={panel}
          projects={projects}
          mobile={mobile}
          reducedMotion={reducedMotion}
          visible={panelVisible}
          previous={
            sections[(index + sections.length - 1) % sections.length].id
          }
          next={sections[(index + 1) % sections.length].id}
          onSelect={select}
          onClose={closePanel}
          onClosed={panelClosed}
          themeSwitch={<ThemeSwitch night={night} onToggle={toggleNight} />}
        />
      )}
    </main>
  );
}
