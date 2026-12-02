"use client";

import Navbar from "./navbar";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "@/i18n/navigation";
import { useMediaQuery } from "@/lib/use-media-query";
import { createContext, useContext, useState } from "react";
import { ScrollProgress } from "./animations";

const RouteTransitionContext = createContext(false);

export function useRouteTransitionComplete() {
  return useContext(RouteTransitionContext);
}

function RouteTransition({ children, name, isStudio }) {
  const [complete, setComplete] = useState(false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const settled = complete || (isStudio && reducedMotion);

  return (
    <RouteTransitionContext.Provider value={settled}>
      {(!isStudio || !complete) && (
        <div
          aria-hidden="true"
          data-route-mask={isStudio ? "studio" : undefined}
          className={isStudio ? "motion-reduce:hidden" : undefined}
        >
          <motion.div
            className="fixed z-40 h-screen w-full bg-gradient-to-b from-black to-gray-900"
            initial={{ height: "100vh" }}
            animate={{ height: "0vh" }}
            exit={{ height: "140vh" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            style={{ borderRadius: "0 0 50px 50px" }}
          />
          <motion.div
            className="pointer-events-none fixed bottom-0 left-0 right-0 top-0 z-50 m-auto h-fit w-fit cursor-default"
            initial={{ opacity: 1, scale: 0.8 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-center text-6xl font-bold tracking-wider text-white sm:text-7xl md:text-8xl">
              {name}
            </span>
          </motion.div>
          <motion.div
            className="fixed bottom-0 z-30 h-screen w-full bg-gradient-to-t from-black to-gray-900"
            initial={{ height: "140vh" }}
            animate={{
              height: "0vh",
              transition: {
                delay: 0.5,
                duration: 0.4,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            onAnimationComplete={isStudio ? () => setComplete(true) : undefined}
            style={{ borderRadius: "50px 50px 0 0" }}
          />
        </div>
      )}
      <motion.div className="relative z-10">{children}</motion.div>
    </RouteTransitionContext.Provider>
  );
}

const TransitionProvider = ({ children }) => {
  const t = useTranslations("Navigation");
  const studio = useTranslations("Studio");
  const pathName = usePathname();
  const path = pathName.replace(/\/$/, "") || "/";
  const isStudio = path === "/studio";

  const pageNames = {
    "/": "home",
    "/about": "about",
    "/portfolio": "portfolio",
    "/contact": "contact",
    "/blog": "blog",
  };

  const displayName = isStudio
    ? studio("title")
    : t(pageNames[path] || "portfolio");

  return (
    <AnimatePresence mode="wait">
      <div
        className={
          isStudio ? "relative w-full" : "relative min-h-screen w-full"
        }
      >
        {/* 全局滚动进度条 */}
        {!isStudio && <ScrollProgress />}

        {!isStudio && (
          <div className="relative z-20 h-24">
            <Navbar />
          </div>
        )}

        {/* 带过场动画的内容区域 */}
        <motion.div
          layout={!isStudio}
          transition={{ duration: 2 }}
          key={pathName}
          className={
            isStudio ? "relative w-full" : "relative min-h-screen w-full"
          }
        >
          {!isStudio && (
            <motion.div
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="fixed inset-0 bg-gradient-to-b from-blue-50 to-indigo-50 transition-colors duration-500 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
            />
          )}
          <RouteTransition name={displayName} isStudio={isStudio}>
            {children}
          </RouteTransition>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TransitionProvider;
