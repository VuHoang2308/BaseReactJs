# Copilot / AI Agent Instructions for BaseReactJs

This file contains focused, actionable guidance to help an AI coding agent be productive in this repository.

1) Project overview
- **Frameworks & build:** Vite + React 19 + TypeScript. Tailwind and Ant Design (antd) are used for styles/components. See `vite.config.ts` and `package.json`.
- **Entry point:** `src/main.tsx` mounts the app; `src/App.tsx` wires the router (`src/router/index.tsx`).
- **Routing:** All routes are defined in `src/router/index.tsx` using `createBrowserRouter` and rendered with `RouterProvider`.

2) Key developer workflows (commands)
- **Dev server:** `npm run dev` (starts Vite, default port 5173).
- **Build:** `npm run build` (runs `tsc -b` then `vite build`). The `tsc -b` step is required because `tsconfig.json` uses project references.
- **Preview production build:** `npm run preview`.
- **Lint:** `npm run lint` (runs eslint for the repo).

3) Important repo conventions & patterns
- **Component locations:** UI primitives and shared components live under `src/components/common`. Page-level views live under `src/page`. Content components live under `src/components/content`.
- **Form pattern:** The codebase uses a generic wrapper `BaseForm<T>` located at `src/components/common/CommonForm.tsx`. Typical usage:

  - Parent creates a form with `const [form] = Form.useForm()` and passes it to `<BaseForm form={form}>`.
  - Submit is often triggered programmatically with `form.submit()` (see `src/page/Login.tsx`).

- **Common input behavior:** `src/components/common/CommonInput.tsx` keeps an internal `inputValue` state and calls an `onChange` prop if provided. When modifying form values, use the `Form` API (e.g., `form.setFieldsValue`) or rely on the `Form.Item` wiring; be aware of the component's internal state when debugging value sync issues.

- **File imports:** Some files import with explicit extensions (e.g., `import App from './App.tsx'`). Preserve or mirror this style when editing imports to avoid import resolution hiccups.

- **TypeScript settings:** `tsconfig.json` references `tsconfig.app.json` and `tsconfig.node.json`. The app `tsconfig.app.json` sets `isolatedModules` and `noEmit`, so the build uses `tsc -b` before `vite build`.

4) Where to make common changes
- **Add route/page:** Add a new component to `src/page/` and add an entry to `src/router/index.tsx` (routes are static arrays passed to `createBrowserRouter`).
- **Add/reuse form controls:** Prefer `src/components/common/*` components (e.g., `CommonInput`, `CommonButton`, `BaseForm`) for visual and behavioral consistency.
- **Styling:** Tailwind classes are used widely; see `index.css` and `tailwind.config.js`.

5) Integration points & external deps to be aware of
- **Ant Design (`antd`)** — Forms, Inputs, Buttons: validate compatibility before replacing with different primitives.
- **Tailwind (`tailwindcss`, `@tailwindcss/vite`)** — Vite plugin configured in `vite.config.ts`.
- **React Router v6+** — Router is `createBrowserRouter` (data-router style). Route configuration is centralized in `src/router/index.tsx`.

6) Quick examples found in the repo
- Programmatic submit (from `src/page/Login.tsx`):

  - `const [form] = Form.useForm()`
  - `<CommonButton onClick={() => form.submit()} />`

- Route file (`src/router/index.tsx`) shows how to add routes:

  - `export const router = createBrowserRouter([{ path: '/login', element: <Login/> }, ...])`

7) Things to watch for / gotchas
- `CommonInput` maintains its own `value` state. If you modify form value handling, validate the Form + input synchronization.
- `tsc -b` is part of the build; incremental TypeScript project references exist — changing `tsconfig` may affect the build step.
- No test framework or test scripts are present in the repository root — do not assume unit tests exist.

8) Editing & PR guidance for an AI agent
- Keep changes minimal and consistent with existing file structure (use `src/components/common` for shared UI).
- Preserve import styles (extensions) and TypeScript `strict` rules in `tsconfig.app.json`.
- Run the dev server locally with `npm run dev` and verify pages at `http://localhost:5173` before proposing large UI changes.

If any area here is unclear or you'd like additional, more specific examples (e.g., a sample new route PR, or a recommended pattern for async API calls), tell me which area to expand. 
