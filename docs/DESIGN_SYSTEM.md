# Design system

Utilo is a privacy-first collection of everyday digital tools. Its interface
uses a quiet visual hierarchy, restrained color, recognizable controls and
clear data-processing feedback. The product name is presented as plain text
in Instrument Sans; a dedicated logo is deferred.

The design system uses shadcn/ui primitives, Lucide icons and Tailwind CSS.
The working component preview is available at `/design-system` during product
development. It demonstrates the actual components in both themes without
depending on static mockups.

## Approved visual refinement (v0.1.0)

The [Stitch prototype](https://stitch.google.com/projects/16071485197381265980)
defines the target direction for a compact utility workspace. The visual
refinement is tracked in issues [#46](https://github.com/AaronMatarrita/utilo/issues/46),
[#47](https://github.com/AaronMatarrita/utilo/issues/47) and
[#48](https://github.com/AaronMatarrita/utilo/issues/48).

The following targets are approved for implementation. The subsequent sections
document the current, implemented baseline until those tasks are completed.

### Target identity

| Reference color | Hex       | Intended use                       |
| --------------- | --------- | ---------------------------------- |
| Terracotta      | `#9B2F00` | Primary actions and selection      |
| Warm orange     | `#C2410C` | Supporting accent and emphasis     |
| Deep teal       | `#006A63` | Positive results and status        |
| Light teal      | `#99EFE5` | Supporting positive surfaces       |
| Blue            | `#0051AF` | Information and technical emphasis |
| Warm surface    | `#FFF8F6` | Light theme base surface           |

Map the reference colors to the existing semantic token system. Define complete
light and dark palettes, including foregrounds, surfaces, border and focus
colors, disabled controls, and success, warning, information and error states.
Validate actual foreground/background pairs for contrast. Keep the established
Light, Dark and System preferences and the textual Utilo wordmark. Design the
dark variant as part of the refinement because the reference primarily depicts
the light theme.

Use locally served DM Sans for headings, Geist for interface text and Geist
Mono for code, editors and technical values. Apply a compact hierarchy and
consistent spacing, with structural dividers and subtle borders. Preserve
readable text, visible focus, touch targets and reduced-motion behavior.

### Target shell and workspace

- Group direct tool destinations by the six existing categories. Keep home,
  category discovery, favorites, current location and mobile navigation.
- Provide a global keyboard-accessible tool switcher with Ctrl+K / Command+K.
- Use a compact action bar for tool title, status, favorite and primary actions.
- Use parallel input/output editors and optional settings or statistics panels,
  with responsive stacking where horizontal space is insufficient.
- Reuse line-numbered editors for suitable technical tools, plus shared actions,
  file input, status badges, validation feedback and copy/download controls.
- Prefer simple panels and dividers with clear scroll regions. Maintain useful
  content width, labelled controls and concise status feedback on mobile.
- Show actual validation, output sizes, metrics and processing states. The
  prototype's sample values and version badge are reference content.

### Existing tool adaptations

Word counter uses the editor and statistics pattern, retaining live counts,
reading time, copy, reset and favorites. Text comparison uses a parallel editor
and result pattern with line numbers, line-level changes, swap sides and an
optional ignore-whitespace mode. Preserve the current word-level highlights
and unified diff copying. Both tools retain their routes and browser-local data.

The remaining tools use the refined patterns as they are implemented according
to the [roadmap](ROADMAP.md).

## Color and themes

Use semantic classes such as `bg-background`, `text-foreground`, `bg-primary`
and `border-input`. The theme values live in `src/app/globals.css` and map to
shadcn/ui's CSS variables.

| Token                    | Light     | Dark      | Purpose                        |
| ------------------------ | --------- | --------- | ------------------------------ |
| `background`             | `#F5F7F5` | `#111C1B` | Page canvas                    |
| `foreground`             | `#182624` | `#F5F7F5` | Primary text                   |
| `card`                   | `#FFFFFF` | `#1C2B29` | Cards and contained surfaces   |
| `primary`                | `#006B63` | `#63E6CF` | Primary action and emphasis    |
| `primary-foreground`     | `#FFFFFF` | `#182624` | Text on primary actions        |
| `secondary`              | `#E5EFEB` | `#293E39` | Secondary actions              |
| `muted`                  | `#EAF0ED` | `#293E39` | Subdued surfaces               |
| `muted-foreground`       | `#526963` | `#A8BEB8` | Supporting content             |
| `accent`                 | `#D5F5EB` | `#254A41` | Selected and hovered surfaces  |
| `accent-foreground`      | `#145B51` | `#A4F6E4` | Text on accent surfaces        |
| `border`                 | `#D8E2DE` | `#344946` | Decorative separators          |
| `input`                  | `#83968F` | `#6C857D` | Interactive control boundary   |
| `ring`                   | `#006B63` | `#63E6CF` | Focus indicator                |
| `destructive`            | `#B32635` | `#FF9FA6` | Errors and destructive actions |
| `destructive-foreground` | `#FFFFFF` | `#351114` | Text on destructive actions    |

Popover and sidebar tokens follow the card and accent pairs. Chart tokens
are reserved for future data tools. Status messages use text and icons in
addition to color.

The user can choose Light, Dark or System. System is the initial preference.
The selected theme is saved under `utilo-theme` in localStorage; it follows
the operating system when System is selected. The layout applies the theme
before hydration using next-themes to minimize visual flashing.

### Favorites

- Use a labeled 44 px star toggle with `aria-pressed` on tool cards and detail
  pages. Filled stars and accent styling indicate saved tools in both themes.
- Present favorites with the existing tool grid and a clear empty state.
- Show loading during initial storage hydration and an accessible notice when
  local persistence is unavailable. The current session remains usable.

## Typography

The application uses Instrument Sans for UI and IBM Plex Mono for source
code, structured data and technical examples. Fontsource delivers both
families from local build assets, so the application makes no external font
requests at runtime.

| Role            | Size / line height                | Weight |
| --------------- | --------------------------------- | ------ |
| Display         | 48 / 54 px (32 / 38 px on mobile) | 700    |
| Page title      | 32 / 40 px                        | 700    |
| Section title   | 24 / 32 px                        | 600    |
| Card title      | 18 / 24 px                        | 600    |
| Body            | 16 / 24 px                        | 400    |
| Supporting text | 14 / 20 px                        | 400    |
| Label           | 12 / 16 px                        | 500    |
| Code            | 14 / 22 px                        | 400    |

Use the shared semantic utilities `text-display`, `text-page`, `text-section`,
`text-card-title`, `text-body`, `text-caption`, `text-label`, and `text-code`.
Use sentence case for interface text. Align numbers and code with the
monospaced font where helpful.

## Layout and shape

- Use a 4 px spacing grid with common gaps of 4, 8, 12, 16, 24, 32 and 48 px.
- Use 8 px control corners, 12 px cards and 16 px overlays.
- Favor clear borders and minimal shadow. Reserve stronger elevation for
  overlays and transient elements.
- Prefer a responsive single-column layout on small screens. Add columns
  only when their content can retain comfortable reading width.
- Default button and input heights are 40 px; use at least 44 px hit areas for
  standalone touch navigation where possible. Keep icon-only controls labeled.
- Transition common interactive state changes in 150–200 ms and honor reduced
  motion preferences.

### Application shell

- Use a 16rem sidebar on desktop (`lg`, 64rem and above) with textual Utilo
  branding, overview navigation, category links and the local-processing note.
- Use the same navigation in a left-side modal Sheet on smaller viewports, with
  visible menu and close controls. Keep the theme selector in the page header.
- Use a 72 px application header with a breadcrumb. On compact screens retain
  the current page label and make ancestor destinations available from the menu.
- Use a single flexible, minimum-width-zero main content column with responsive
  horizontal gutters of 20, 24 and 32 px and a 1280 px maximum content width.
- Give navigation rows and icon-only menu controls a minimum 44 px hit area.
  Highlight the active category or destination with the sidebar accent tokens.
- Provide a keyboard-visible skip link, clear focus treatment, accessible
  current-location semantics and modal focus management.

## Components and icons

The shadcn/ui source components live under `src/components/ui/` and consume
semantic tokens. `components.json` configures the `new-york` registry style
and Lucide icon library. Add further primitives when their features need them.

| Component                | Pattern                                                                      |
| ------------------------ | ---------------------------------------------------------------------------- |
| Button                   | Primary action, secondary, outline, ghost, destructive and disabled variants |
| Card                     | Consistent titles, descriptions and content padding                          |
| Input / Textarea / Label | Explicit labels, helper text and validation states                           |
| Native select / Switch   | Labeled format choices and toggleable options                                |
| Badge                    | Compact metadata and status labels                                           |
| Alert                    | Accessible feedback and validation messages                                  |
| Dropdown menu            | Theme and other contextual choices                                           |
| Sheet                    | Responsive navigation drawer                                                 |
| Breadcrumb               | Current route and parent category hierarchy                                  |
| Separator / Tooltip      | Grouping and supplementary accessible descriptions                           |

Use Lucide icons with a consistent 1.8–2 px stroke and typical sizes of
16, 20 or 24 px. The catalog's proposed category icons are `Type`, `Image`,
`CodeXml`, `FileText`, `Layers`, and `Database`. Action controls use icons
such as `Search`, `Star`, `Copy`, `Download`, `RotateCcw`, `Sun`, `Moon`,
and `Monitor`. Icons accompanying visible text are decorative; icon-only
controls must provide an accessible name.

## Shared tool interface

Compose tool pages with the reusable components in `src/components/tools/`.
The interactive reference is available at `/design-system` under Tool workspace.

| Component       | Responsibility                                                                   |
| --------------- | -------------------------------------------------------------------------------- |
| `ToolWorkspace` | Responsive input, options and result layout                                      |
| `ToolPanel`     | Titled card with optional description and footer                                 |
| `ToolTextField` | Controlled text input or selectable read-only output, with accessible validation |
| `ToolFileInput` | Single local file selection, drag and drop, size and format checks, removal      |
| `ToolOptions`   | Labeled fieldset for tool-specific settings                                      |
| `ToolResult`    | Empty, processing, ready and error states                                        |
| `ToolActions`   | Copy text, download text or binary data and reset through explicit actions       |

Features own their input, settings, results and reset behavior. Pass null for
unavailable copy or download values and omit unused actions. Pass an empty
string to allow copying an intentionally empty result. Action feedback is
announced through live regions, and errors are visible. File format and size
checks provide early feedback; actual parsers must validate their input.
File metadata and results stay in the browser.

Text comparisons use parallel text panes that stack on compact screens, with
accent-colored underlined additions and destructive-colored strikethrough
removals. Visible markers identify changed whitespace and line breaks. Each
pane has a labeled keyboard-accessible scroll region.

## Accessibility and interaction

- Target WCAG 2.2 AA. Use the semantic theme pairs for sufficient text
  contrast and reserve decorative borders for noninteractive surfaces.
- Keep keyboard focus visually distinct. Do not rely on hover or color alone.
- Expose invalid inputs with `aria-invalid`, visible error copy and associated
  descriptions. Announce action results through an appropriate live region.
- Disable unavailable actions and provide visible feedback during processing.
- Preserve browser keyboard navigation, adjustable zoom and reduced motion.
- Copy and export tools operate on explicit user action. Tool data remains
  local to the browser, including during previews and validation.

The selected token pairs achieve contrast ratios of approximately 14.54:1
(light body text), 16.18:1 (dark body text), 6.40:1 (light primary button)
and 10.25:1 (dark primary button). The target still requires checking the
final interfaces with keyboard, contrast and responsive testing.
