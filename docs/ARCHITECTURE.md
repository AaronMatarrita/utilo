# Architecture

Utilo is a static, privacy-first Next.js App Router application. It organizes
tools into independent feature modules and executes user data processing in the
browser. Its core architecture supports the first public preview of ten tools,
the complete initial catalog of fifteen tools and a planned expansion to
nineteen tools in v1.1.0.

## Architecture overview

```mermaid
flowchart TD
  App["App Router: pages, layouts, metadata"] --> Config["Configuration: route registry and catalog"]
  App --> Features["Feature modules"]
  App --> Components["Shared interface components"]
  Config --> Manifests["Category route manifests"]
  Features --> Components
  Features --> Shared["Shared utilities, hooks and types"]
  Components --> Shared
  Manifests --> Shared
```

The composition of a route belongs to `app`, while a feature owns its tool UI,
processing algorithms and feature-specific types. The configuration layer
aggregates lightweight manifests for the typed tool catalog and static routing.
Shared interface components use the [design system](DESIGN_SYSTEM.md).

## Approved pre-preview refinement

The [roadmap](ROADMAP.md) includes a three-stage design refinement before
further tool implementation. The existing architecture remains the basis for
the changes. Issue #46 completed the shared design token and component refinement, #47
refines application composition, and #48 adapts the implemented text tools.
Their target direction is documented in the [design system](DESIGN_SYSTEM.md).

The planned workspace refinement places common navigation, global search,
tool headers, action bars, editor presentation and responsive pane composition
in the shared component layer. Global search and navigation continue deriving
destinations from the typed catalog. Retain stable tool IDs, routes, favorites,
theme preferences and the static export model. Feature modules continue owning
their processing functions and input/output state.

For text comparison, extend the feature's pure processing contracts to support
line-level differences, optional whitespace handling and rendering of line
numbers; keep copy behavior consistent with the selected comparison semantics.
Use shared editor presentation for other compatible tools. Keep reusable image
decoding and transformation logic within the image module, with individual
compression, resizing and format-conversion routes.

The future Regex, YAML/JSON, SQL and JWT tool modules will be added through the
existing data-only manifests and static route component registration when their
release is implemented. JWT inspection and any subsequent signature verification
must have distinct accurate result states. Continue local-only processing and
avoid persisting tool inputs, including token content.

## Directory structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── design-system/
│   ├── favorites/
│   ├── [category]/
│   │   ├── page.tsx
│   │   └── [tool]/page.tsx
│   ├── not-found.tsx
│   └── robots.ts
├── components/
│   ├── design-system/
│   ├── favorites/
│   ├── layout/
│   ├── tools/
│   └── ui/
├── config/
│   ├── tools.ts
│   ├── tool-routes.ts
│   └── navigation.ts
├── features/
│   ├── text/
│   ├── images/
│   ├── developer/
│   ├── documents/
│   ├── productivity/
│   └── data/
├── lib/
│   ├── browser/
│   ├── routes.ts
│   └── utils.ts
└── types/
    ├── tool-catalog.ts
    └── tool-route.ts
tests/
```

Shared tool controls live under `src/components/tools/`.
Cross-feature React hooks will live under `src/hooks/` when required.
Shared types belong in `src/types/`; feature-specific
types remain with the feature.

## Module boundaries

| Layer        | Responsibility                                                       |
| ------------ | -------------------------------------------------------------------- |
| `app`        | Static route generation, page composition, metadata and layout       |
| `config`     | Lightweight, typed registration of the valid route hierarchy         |
| `features`   | Individual tool logic, interaction and category-specific shared code |
| `components` | Reusable presentation and accessible interface primitives            |
| `lib`        | Reusable, feature-independent functions and browser API adapters     |
| `types`      | Data contracts shared across layers                                  |

Dependencies flow toward shared modules. Feature code may use shared components
and utilities. Pure processing functions do not import React, Next.js or UI
modules. A feature should not import another category's implementation; when
multiple categories genuinely need the same capability, extract it into `lib`.
The configuration layer imports only data-only feature manifests. Tool
components are composed by the application rather than included in the
route manifest, which keeps static route discovery independent of browser
APIs and large libraries.

## Feature modules

Each category owns a `manifest.ts` file that satisfies the shared
`CategoryManifest` contract. The manifest supplies category and tool metadata
as data-only records. Once a tool is implemented, it owns a directory within
the category. For example:

```text
features/text/
├── manifest.ts
└── word-counter/
    ├── word-counter.tsx       # Client component and interaction state
    ├── count-words.ts         # Pure transformation function
    └── types.ts               # Feature-specific contracts, when needed
```

Keep state local to the tool unless another feature needs that state. Write unit
tests for the pure processing functions in `tests/`, including valid, empty,
invalid and boundary inputs. Browser API adapters should be tested separately.
The images module will share decoding, preview and export code across its three
tools so that the compressor, resizer and converter retain a consistent
processing pipeline.

## Static routing

Route paths are registered in the six category manifests, aggregated through
`src/config/tools.ts` and projected into static parameters by
`src/config/tool-routes.ts`. `src/lib/routes.ts` provides consistent path
builders. The App Router enumerates these routes with `generateStaticParams`
during compilation and awaits the asynchronous `params` passed to each page.
Unregistered categories, mismatched tool/category pairs and unknown slugs
resolve to `notFound()`. `dynamicParams = false` ensures unregistered routes
are never generated on demand.

| Category route  | Tool slugs                                              |
| --------------- | ------------------------------------------------------- |
| `/text`         | `word-counter`, `text-diff`, `case-converter`           |
| `/images`       | `compress`, `resize`, `convert`                         |
| `/developer`    | `json-formatter`, `uuid-generator`, `base64`            |
| `/documents`    | `converter`                                             |
| `/productivity` | `qr-generator`, `password-generator`, `date-calculator` |
| `/data`         | `csv-to-json`, `remove-duplicates`                      |

The six category pages list their catalog entries, and the fifteen tool pages
render implemented tools or their development status. Each page derives
its title and description from the catalog, and tool pages also have search
keywords in their metadata. Before the first public release, static generation
and indexing should reflect tool availability.

The dynamic tool route maps implemented catalog IDs to feature components while
keeping their manifests data-only. The Word counter is the first available
tool. Its `count-words.ts` module computes statistics independently of React;
`word-counter.tsx` composes the shared workspace, input, result and action
components. Unicode-aware segmentation counts words, graphemes and sentences,
with a basic Unicode fallback if the browser lacks `Intl.Segmenter`. Whitespace
is excluded from the second character count; blank lines separate paragraphs.
Reading time uses 200 words per minute, rounded up to the nearest second.

The Text comparison tool uses `diff` (jsdiff) in its `compare-text.ts` module
for word, punctuation and whitespace differences and a copyable unified patch.
It preserves the input text on each side of the comparison, bounds expensive
diff calculations with a timeout, and displays the result using shared panels
and actions. React renders input as text; tool content stays in memory.

Static content such as the homepage, `/favorites` and `/design-system` has
its own fixed App Router route and is independent of category registrations.

## Typed tool catalog

`src/types/tool-catalog.ts` defines the category, tool, icon, availability,
priority and filter contracts. The category manifests are the authoritative
metadata source. The catalog derives the following fields once from those
manifests:

- Category records have a stable identifier, name, description, icon key, path
  and their associated tools.
- Tool records have a category-qualified identifier (`text/word-counter`),
  slug, name, description, category identifier, path, icon key, keywords,
  priority (`P0` or `P1`), availability (`planned` or `available`) and
  featured flag. IDs and paths are derived from the registered slugs and should
  remain stable after publication.
- The icon keys resolve to Lucide components in
  `src/components/catalog/catalog-icons.ts`. The manifests and catalog remain
  serializable and independent of React.

The catalog currently contains six categories and fifteen planned tools,
split into ten P0 and five P1 entries. The featured subset is an editorial
selection of the word counter, image compressor and JSON formatter; it does not
require analytics or a backend.

Consumers should use the shared catalog APIs:

| API                                       | Purpose                                                                                        |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `categoryCatalog` / `getCategory(id)`     | Category metadata and tools in manifest order                                                  |
| `toolCatalog` / `getTool(category, slug)` | Full tool metadata and route resolution                                                        |
| `getToolById(id)`                         | Resolve a stable identifier, including saved favorites                                         |
| `getTools(filters)`                       | Filter by category, priority, availability or featured status                                  |
| `searchTools(query, filters)`             | Case- and accent-insensitive, multi-term search across names, descriptions, slugs and keywords |

The search logic uses local metadata, requires all query terms to match, and
preserves the catalog order. An empty query returns the filtered catalog.
Search and category views can explicitly request planned records during
development. Public tool listings should request `availability: "available"`
to include only usable tools. Completing a tool changes its availability in
its existing category manifest.

## Application shell and navigation

The root layout mounts `ApplicationShell` once, with the existing theme and
tooltip providers. Route pages supply content through `children` and share
the shell's page header, sidebar, main landmark and skip link. The application
shell reads the current pathname on the client, while route pages retain their
static Server Component composition.

The data-only `src/config/navigation.ts` derives category links and breadcrumb
hierarchies from the tool catalog. Exact matches and active ancestor
categories have distinct accessible current states. Navigation icon keys are
provided by the catalog, and the Lucide components remain in the presentation
layer, shared with the design system preview.

The desktop sidebar is persistent and scrollable independently of content.
Below the `lg` breakpoint (64rem), the same navigation structure is presented
in a modal shadcn/ui Sheet. It closes when a destination is selected, the user
navigates browser history or the viewport returns to desktop size.
The Favorites route displays locally saved catalog tools, including a loading
state during hydration and an empty state with a link to browse tools.

## Catalog presentation and search

The homepage and category pages render their headings as Server Components and
compose the shared `CatalogExplorer` as a Client Component. Reusable
`ToolCard`, `ToolGrid` and `CategoryCard` components consume catalog records
and adapt to the available width inside the application shell.

The homepage presents featured tools and the category directory when the
search query is empty. Typing a query displays matching tools in place. Each
category page uses the same explorer with its category filter, allowing local
search within that category. Search state remains in memory and the shared
`searchTools` function provides matching without remote requests. The field
supports Ctrl/Command+K to focus, Escape to clear, an explicit clear control,
and accessible result-count and empty states.

During development, all planned tools remain discoverable and are explicitly
labeled as coming soon. Their links open the existing development status pages.
Once a tool is available, its catalog record changes the card action to Open
tool. Before public release, apply the available-only filter across catalog
listings and search, and adjust category counts to the same availability set.
Favorite toggles are shared across catalog cards and tool detail pages. The
homepage displays up to three saved tools with a link to the full favorites
view.

## Local preferences

`FavoritesProvider` wraps the application shell and exposes a shared snapshot
of saved tool IDs. The browser store in `lib/browser/favorites.ts` uses React's
external-store subscription pattern with an empty, loading server snapshot.
After hydration it loads `utilo-favorites` from localStorage, validates IDs
against the catalog, removes duplicates and responds to cross-tab storage
changes. If storage access or writing fails, the store retains favorites in
memory and the shell displays a session-only notice. Invalid stored JSON falls
back to an empty list.

The existing `ThemeProvider` uses next-themes for Light, Dark and System,
persisting only the preference in `utilo-theme`. Both preference features work
without a backend and do not store tool inputs or results.

## Client-side processing and privacy

Tools compose the shared workspace, panels, controlled input fields, options,
result states and actions. Feature modules control processing and data state.
The browser adapters in `lib/browser/` provide clipboard access, file metadata
validation and local download creation for text or Blob results. These helpers
are shared across feature categories and can be tested independently.

```mermaid
flowchart LR
  Input["User input or local file"] --> Validation["Input validation"]
  Validation --> Processor["Pure function or browser API"]
  Processor --> Output["In-memory result and preview"]
  Output --> Action["Explicit copy or local download"]
```

- Server Components generate static UI and metadata from public manifest data.
- Client Components handle interactive inputs, state and local processing.
- Browser APIs are accessed only in browser-executed handlers, effects or
  utility functions, never during module evaluation or prerendering. The
  shared clipboard adapter in `lib/browser/clipboard.ts` centralizes one such
  capability and lets the caller handle unsupported browsers or permission
  failures.
- Heavy dependencies should be imported at the point of use, ideally via a
  dynamic import, so the catalog and unrelated tool pages remain lightweight.
  Introduce Web Workers when profiling shows processing blocks the UI.
- LocalStorage is reserved for non-sensitive user preferences such as the
  theme and favorites. Text, files, passwords and generated results remain in
  memory during the active session; do not persist or upload them.
- Validate file input and revoke temporary object URLs after their use. Use
  Web Crypto for password and UUID generation. Sanitize or isolate content
  produced from imported Markdown.

## Delivery and verification

`next.config.ts` enables `output: "export"`. `npm run build` produces static
HTML, scripts, style sheets and other assets under `out/`. No runtime backend,
account system or database is required for the planned tools. Vercel serves
these assets after the corresponding Git integration deployment.

Automated checks run lint, format verification, TypeScript, Vitest and the
production build. Catalog and route tests verify metadata, registry coverage,
priority and availability filters, search, unique paths and invalid lookups.
Each new tool should include processing tests
and be tested in the browser for accessibility, file handling and local-only
processing before it is considered ready for publication.
