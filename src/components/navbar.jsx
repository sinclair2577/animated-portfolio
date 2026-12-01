"use client";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useState } from "react";
import {
  RiFacebookBoxFill,
  RiGithubFill,
  RiQqFill,
  RiTwitterFill,
  RiWechatFill,
} from "react-icons/ri";
import LanguageSwitcher from "./language-switcher";

import { links } from "@/router/index";

const Navbar = () => {
  const t = useTranslations("Navigation");
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathName = usePathname();

  // 控制音乐播放器展开与折叠内容
  const [isHovered, setIsHovered] = useState(false);

  const topVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
      backgroundColor: "rgb(255,255,255)",
    },
  };

  const centerVariants = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };

  const bottomVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255,255,255)",
    },
  };

  const listVariants = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariants = {
    closed: {
      x: -10,
      opacity: 0,
    },
    opened: {
      x: 0,
      opacity: 1,
    },
  };

  // 处理主题变化
  const handleThemeChange = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  const handleClickNavLink = () => {
    setIsHovered(false);
  };

  return (
    <div className="grid h-full w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-4 text-xl sm:px-8 md:px-12 lg:px-20 xl:px-24">
      <div className="relative z-50 flex min-w-0 items-center justify-start">
        {/* Responsive Menu */}
        <div className="relative flex lg:hidden">
          {/* Menu Button */}
          <button
            className="relative z-50 flex h-8 w-10 flex-col justify-between"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={t("menu")}
            aria-expanded={open}
          >
            <motion.div
              variants={topVariants}
              animate={open ? "opened" : "closed"}
              className="h-1 w-10 origin-right rounded bg-black dark:bg-white"
            ></motion.div>
            <motion.div
              variants={centerVariants}
              animate={open ? "opened" : "closed"}
              className="h-1 w-10 rounded bg-black dark:bg-white"
            ></motion.div>
            <motion.div
              variants={bottomVariants}
              animate={open ? "opened" : "closed"}
              className="h-1 w-10 origin-right rounded bg-black dark:bg-white"
            ></motion.div>
          </button>
          {/* Menu list */}
          {open && (
            <motion.div
              variants={listVariants}
              initial="closed"
              animate="opened"
              className="fixed inset-0 z-40 flex h-[100dvh] w-screen flex-col items-center justify-center gap-8 bg-black text-3xl text-white"
            >
              {links.map((link) => (
                <motion.div
                  variants={listItemVariants}
                  key={t(link.key)}
                  className="cursor-pointer"
                >
                  <Link href={link.url} onClick={() => setOpen(false)}>
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
        {/* Links */}
        <div className="hidden items-center gap-2 whitespace-nowrap text-sm lg:flex xl:gap-4 xl:text-base">
          {links.map((link) => (
            <Link
              href={link.url}
              className={`rounded p-1 ${pathName == link.url && "bg-black text-white dark:bg-white dark:text-black"}`}
              key={t(link.key)}
              onClick={handleClickNavLink}
            >
              {" "}
              {t(link.key)}
            </Link>
          ))}
        </div>
      </div>
      {/* LOGO */}
      <div className="shrink-0 justify-self-center">
        <Link
          href="/"
          className="flex items-center justify-center gap-1 rounded-md bg-black p-1 text-xs font-semibold dark:bg-white sm:text-sm"
        >
          <span className="hidden text-white dark:text-black sm:inline">
            Sinclair
          </span>
          <span className="flex h-6 w-8 items-center justify-center rounded bg-white text-xs text-black dark:bg-black dark:text-white sm:h-8 sm:w-12">
            .site
          </span>
        </Link>
      </div>

      <div className="relative z-50 flex min-w-0 items-center justify-end gap-1 sm:gap-2 xl:gap-4">
        {/* Social */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link href="https://github.com/sinclair2577">
            <RiGithubFill className="size-8" />
          </Link>
          <Link href="/">
            <RiWechatFill className="size-8" />
          </Link>
          <Link href="/">
            <RiQqFill className="size-8" />
          </Link>
          <Link href="/">
            <RiFacebookBoxFill className="size-8" />
          </Link>
          <Link href="https://x.com/liyho197936">
            <RiTwitterFill className="size-8" />
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          {/* Extra Content */}
          <div className="relative flex items-center gap-1 sm:gap-2">
            {/* <div className="relative">
              <Button
                className="relative flex h-8 w-8 items-center rounded-2xl p-1 focus:outline-none"
                aria-label={t("music")}
                aria-expanded={isHovered}
                onClick={() => setIsHovered(!isHovered)}
              >
                <motion.div
                  transition={{
                    type: "spring",
                    visualDuration: 0.2,
                    bounce: 0.2,
                  }}
                >
                  <Music className="h-7 w-7 rotate-0 scale-100 items-center p-1 transition-all" />
                </motion.div>
              </Button>
              <MusicPlayer isHovered={isHovered} />
            </div> */}
            <Button
              className="relative flex h-8 w-8 items-center justify-center rounded-2xl p-1 focus:outline-none sm:w-16 sm:justify-start dark:sm:justify-end"
              onClick={handleThemeChange}
              aria-label={t("theme")}
            >
              <motion.div
                layout
                className="flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7"
                transition={{
                  type: "spring",
                  visualDuration: 0.2,
                  bounce: 0.2,
                }}
              >
                <Sun className="h-[1.2rem] w-[1.2rem] dark:hidden" />
                <Moon className="hidden h-[1.2rem] w-[1.2rem] dark:block" />
              </motion.div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
