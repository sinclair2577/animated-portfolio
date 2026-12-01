# Repository Guidelines

## Project Structure & Module Organization

- `src/app/[locale]/` contains the bilingual App Router pages and locale layout. `src/app/page.jsx` selects a language at the root URL. The shared document layout and styles live in `src/app/layout.js` and `src/app/globals.css`.
- `src/components/` contains shared components, with Motion effects in `animations/` and UI primitives in `ui/`. Shared helpers live in `src/lib/`, and navigation links are defined in `src/router/index.js`.
- Edit shared project metadata, skills, and music in `src/data/index.js`. Maintain matching translations in `messages/zh.json` and `messages/en.json`, with routing in `src/i18n/`. Static assets live in `public/`, including images under `public/asserts/img/` and Markdown posts under `public/posts/`.

## Build, Test, and Development Commands

Use npm and Node.js 20 to match `.github/workflows/nextjs.yml`.

- `npm ci` installs dependencies from the committed lockfile.
- `npm run dev` starts the local development server at `http://localhost:3000`.
- `npm run lint` runs ESLint with the Next.js Core Web Vitals rules.
- `npm run build` creates the static production site in `out/`.
- `npm start` or `npm run server` previews `out/` locally. Set `NEXT_PUBLIC_BASE_PATH` at build time for a GitHub Pages project subpath.

## Coding Style & Naming Conventions

Use JavaScript and JSX with two-space indentation, double quotes, and semicolons. Use PascalCase for React component names and follow nearby filename conventions. Keep App Router filenames such as `page.jsx` and `layout.js`. Use the `@/` alias for imports from `src/`. Format changed files with Prettier, which sorts Tailwind CSS classes through the configured plugin.

## Testing Guidelines

The project uses manual testing and has no configured test runner, coverage target, or test naming convention. Run lint and a production build before opening a PR. Check affected routes at desktop and mobile widths. Check `/zh/` and `/en/`, browser-language selection at `/`, manual switching, and the document language after switching. Unprefixed business URLs such as `/about/` should return 404. For portfolio changes, open a project and reload its detail URL directly. For animation or theme changes, check the affected interactions in light and dark modes.

## Commit & Pull Request Guidelines

Recent commits use prefixes such as `feat:`, `fix:`, and `refactor(portfolio):`. Write a short, imperative subject. In the PR, summarize the change, list the checks you ran, and link the relevant issue if one exists. Include screenshots for layout changes or a short recording for motion changes.
