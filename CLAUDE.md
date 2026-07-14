# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint (config in `.oxlintrc.json`)

There is no test runner configured in this project (no test script, no test files).

## Architecture

This is a single-page Vite + React 19 app using MUI (Material UI v9) for all UI components. There is no router — navigation is plain React state.

- `src/main.jsx` mounts `App` into `#root`.
- `src/App.jsx` owns the single piece of navigation state (`selectedTab`), maps tab keys to view components via a `VIEWS` object, and renders the active view next to `Sidebar`. To add a new "page", add an entry to `VIEWS` and a corresponding button in `Sidebar`.
- `src/components/Sidebar.jsx` is a permanent MUI `Drawer` with hardcoded nav items; it's a controlled component (`selected`/`onSelect` props), not reading state itself.
- `src/views/` contains one component per top-level tab (`InfoView`, `ClaudeView`, `GroupsView`). `InfoView` is leftover Vite template scaffolding (hero graphic, counter, doc links) and still pulls in `App.css`/assets — treat it as boilerplate rather than a pattern to replicate for new views.
- `src/theme.js` builds the MUI theme via `createAppTheme(prefersDarkMode)`. Light/dark mode is derived automatically from the OS-level `prefers-color-scheme` media query (see `useMediaQuery` in `App.jsx`) — there is no in-app theme toggle. Palette values are deliberately chosen to meet WCAG AA contrast; keep that in mind when adjusting colors.
- `src/hooks/useLocalStorage.js` is a generic `useState` + `localStorage` sync hook (JSON serialized, read/write failures are swallowed). `GroupsView` is the reference usage for persisting simple list/CRUD state client-side — there is no backend/API layer in this app.
