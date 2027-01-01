# Roadmap

Utilo uses the [Stitch prototype](https://stitch.google.com/projects/16071485197381265980)
as the approved visual and interaction reference for the pre-preview refinement.
The initial catalog retains its six categories and fifteen tools. Four additional
utilities are planned for v1.1.0, bringing the planned catalog to nineteen tools.

## Foundation

- [x] Establish visual identity, themes, responsive navigation and layout.
- [x] Build typed catalog, search and category pages.
- [x] Create shared tool components.
- [x] Implement favorites and local preferences.

## v0.1.0 — Public preview (P0)

### Completed tools

- [x] Word counter
- [x] Text diff

### Visual refinement before further tool development

Complete these tasks in order before resuming issue #19. They are part of the
v0.1.0 milestone and required for the public preview.

- [x] [#46 — Refine design system based on Stitch](https://github.com/AaronMatarrita/utilo/issues/46).
      Adopt the new visual identity, local typography, semantic feedback, and both
      themes. Update the interactive design preview and verify accessibility.
- [ ] [#47 — Refine application shell and tool workspace](https://github.com/AaronMatarrita/utilo/issues/47).
      Build compact navigation, a global tool switcher, reusable editor and
      action-bar patterns, and responsive workspaces. Depends on #46.
- [ ] [#48 — Refactor existing tools to the refined design](https://github.com/AaronMatarrita/utilo/issues/48).
      Adapt Word counter and Text comparison, including line-level comparison,
      swap sides and optional whitespace handling. Depends on #46 and #47.

### Remaining P0 tools and release

- [ ] Case converter
- [ ] Image compressor
- [ ] Image resizer
- [ ] Image format converter
- [ ] JSON formatter (include key sorting and a tree view according to the prototype)
- [ ] QR generator
- [ ] Password generator
- [ ] CSV to JSON
- [ ] Validate accessibility, mobile behavior, privacy, performance and export.
- [ ] Publish preview release and verify the production URL.

The three image tools retain their individual routes and share a common image
pipeline. Use the prototype's before/after preview, dimensions, file sizes,
compression reduction and settings layout where applicable. CSV to JSON and the
document converter retain their own workflows and planned format support.

## v1.0.0 — Complete initial catalog (P1)

- [ ] UUID generator
- [ ] Base64 encoder/decoder (include URL-safe mode)
- [ ] Document converter (Markdown/TXT to HTML or browser PDF)
- [ ] Date calculator
- [ ] Duplicate remover
- [ ] Complete metadata, sitemap, robots and portfolio screenshots.
- [ ] Repeat release validation and publish stable version.

## v1.1.0 — Catalog expansion (P2)

The existing issue [#36](https://github.com/AaronMatarrita/utilo/issues/36) tracks
planning for the additional tools. Define their individual implementation
issues and acceptance criteria when preparing this release.

- [ ] Regex tester — pattern, flags, test input, match highlighting and captured groups.
- [ ] YAML ↔ JSON — bidirectional conversion, syntax validation and copy/download.
- [ ] SQL formatter — dialect selection, formatting, keyword casing and minification.
- [ ] JWT decoder — inspect header, payload and claims locally; show verified
      signature status only when verification with an appropriate key is performed.
- [ ] Validate the expanded nineteen-tool catalog and publish the compatible release.

Batch image processing, additional file formats, advanced image metrics and
offline/PWA support are future enhancements to evaluate independently of the
initial catalog and v1.1.0 scope.
