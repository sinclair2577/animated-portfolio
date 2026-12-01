import {
  SiCesium,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import englishMessages from "../../messages/en.json";

export const musics = [
  {
    title: "Come Around Me",
    artists: "Justin Bieber",
    coverUrl:
      "https://res.cloudinary.com/da6nwaqba/image/upload/v1756519236/come_around_me_xjaqil.jpg",
    externalUrl:
      "https://res.cloudinary.com/da6nwaqba/video/upload/v1756517455/M5000049uTDV38OVBG_hhfq2q.mp3",
    createdAt: new Date(),
  },
  {
    title: "Love Song",
    artists: "方大同",
    coverUrl:
      "https://res.cloudinary.com/da6nwaqba/image/upload/v1756519236/love_song_ragrgd.jpg",
    externalUrl:
      "https://res.cloudinary.com/da6nwaqba/video/upload/v1756517944/M500004bMWSV4F4x85_i37ajb.mp3",
    createdAt: new Date(),
  },
  {
    title: "Dead man",
    artists: "蔡徐坤",
    coverUrl:
      "https://res.cloudinary.com/da6nwaqba/image/upload/v1756519236/dead_man_d1nams.jpg",
    externalUrl:
      "https://res.cloudinary.com/da6nwaqba/video/upload/v1756517946/M500003kF8xn0K54o2_r0qqde.mp3",
    createdAt: new Date(),
  },
];

export const skills = [
  { title: "JavaScript", icon: <SiJavascript /> },
  { title: "TypeScript", icon: <SiTypescript /> },
  { title: "React", icon: <SiReact /> },
  { title: "Next.js", icon: <SiNextdotjs /> },
  { title: "Vue", icon: <SiVuedotjs /> },
  { title: "Tailwind CSS", icon: <SiTailwindcss /> },
  { title: "Node.js", icon: <SiNodedotjs /> },
  { title: "Express", icon: <SiExpress /> },
  { title: "Python", icon: <SiPython /> },
  { title: "FastAPI", icon: <SiFastapi /> },
  { title: "PostgreSQL", icon: <SiPostgresql /> },
  { title: "Prisma", icon: <SiPrisma /> },
  { title: "Redis", icon: <SiRedis /> },
  { title: "Git", icon: <SiGit /> },
  { title: "Docker", icon: <SiDocker /> },
  { title: "Vite", icon: <SiVite /> },
  { title: "Cesium", icon: <SiCesium /> },
];

export const experiences = [
  {
    date: "2026.08 - 2026.11",
    tech: "React + TypeScript + Vite + Jotai + WebSocket + JSBridge",
    ...englishMessages.Data.experiences[0],
  },
  {
    date: "2025.09 - 2026.03",
    tech: "React + Vue + ProComponents + pnpm + micro-app + Docker",
    ...englishMessages.Data.experiences[1],
  },
  {
    date: "2024.10 - 2025.06",
    tech: "Next.js + TypeScript + Tailwind CSS + ECharts + iframe",
    ...englishMessages.Data.experiences[2],
  },
];

export const portfolios = [
  {
    id: 1,
    slug: "fusion-flow",
    img: "/asserts/img/fusion-flow-feature-chat-v1.png",
    gallery: [
      "/asserts/img/fusion-flow-feature-chat-v1.png",
      "/asserts/img/fusion-flow-feature-artifact-v1.png",
      "/asserts/img/fusion-flow-feature-approval-v1.png",
    ],
    color: "from-indigo-500 to-violet-600",
    darkColor: "dark:from-indigo-950 dark:to-violet-900",
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Vercel AI SDK",
      "PostgreSQL",
      "Redis",
      "NextAuth",
      "Playwright",
    ],
    ...englishMessages.Data.projects["fusion-flow"],
  },
  {
    id: 2,
    slug: "neostar",
    img: "/asserts/img/neostar-home-concept-v1.png",
    gallery: [
      "/asserts/img/neostar-home-concept-v1.png",
      "/asserts/img/neostar-speaking-concept-v1.png",
    ],
    color: "from-teal-500 to-cyan-600",
    darkColor: "dark:from-teal-950 dark:to-cyan-900",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Jotai",
      "Tailwind CSS",
      "SSE",
      "WebSocket",
      "MediaSource",
      "JSBridge",
    ],
    ...englishMessages.Data.projects.neostar,
  },
  {
    id: 3,
    slug: "platform-large-screen",
    githubLink: "https://github.com/sinclair2577/cimp-page-dashboard",
    color: "from-blue-300 to-violet-300",
    darkColor: "dark:from-blue-900/90 dark:to-violet-900/90",
    img: "/asserts/img/platform-large-screenshot.png",
    gallery: ["/asserts/img/platform-large-screenshot.png"],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "ECharts",
      "iframe",
      "postMessage",
      "Docker",
    ],
    ...englishMessages.Data.projects["platform-large-screen"],
  },
  {
    id: 4,
    slug: "sinc-cli",
    color: "from-red-300 to-blue-300",
    darkColor: "dark:from-red-900/90 dark:to-blue-900/90",
    img: "/asserts/img/si-cli-screenshot.png",
    gallery: ["/asserts/img/si-cli-screenshot.png"],
    demoLink: "https://sinclair2577.github.io/si-cli/",
    githubLink: "https://github.com/sinclair2577/si-cli",
    techStack: ["TypeScript", "Node.js", "Commander.js", "Inquirer"],
    ...englishMessages.Data.projects["sinc-cli"],
  },
];

export function getExperiences(translations) {
  const translated = translations.raw("experiences");
  return experiences.map((experience, index) => ({
    ...experience,
    ...translated[index],
  }));
}

export function getPortfolios(translations) {
  const translated = translations.raw("projects");
  return portfolios.map((project) => ({
    ...project,
    ...translated[project.slug],
  }));
}
