# Architecture

Utilo is a static Next.js application. User-provided input, files and transformed
results stay in the browser. No account, backend or database is required.

## Planned structure

- `src/app/`: application layout, pages, static category and tool routes.
- `src/components/`: reusable layout, UI and tool input/output components.
- `src/config/tools.ts`: typed catalog, navigation and static route metadata.
- `src/features/`: independent modules by tool category, with pure processing
  functions separated from UI.
- `src/hooks/`, `src/lib/`, `src/types/`: shared utilities.
- `tests/`: automated tests across features.

Dynamic route segments will be enumerated at build time with
`generateStaticParams`. Browser-only APIs are used inside client components or
browser-executed functions. Heavy processing dependencies are loaded lazily.
Web Workers can be introduced when measured processing cost warrants them.

Preferences and favorites may use localStorage. Tool inputs, uploaded files and
passwords are not persisted. Use Web Crypto for UUID and password generation,
validate imported content, and sanitize rendered Markdown.

## Delivery

`npm run build` exports the application to `out/`. GitHub Actions validates
changes. Vercel serves static deployments from the Git integration.
