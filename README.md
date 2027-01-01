# Utilo — Everyday Digital Tools

Utilo is a privacy-first web application for everyday text, image, development,
document, productivity and data tasks. It is an independent portfolio project.

**Status:** Word counter and Text comparison are implemented. A pre-preview
visual refinement based on the approved Stitch prototype is planned before
continuing with the remaining v0.1.0 tools.

The roadmap targets ten tools for v0.1.0, fifteen for v1.0.0 and nineteen for
v1.1.0. See the [roadmap](docs/ROADMAP.md) for the refinement sequence and
release scope.

## Getting started

Prerequisites: Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons,
Vitest and Vercel. Tools will process inputs in the browser and use shared UI
components.

The design system can be previewed at http://localhost:3000/design-system.

## Quality checks

| Command                 | Purpose                 |
| ----------------------- | ----------------------- |
| `npm run lint`          | ESLint                  |
| `npm run format:check`  | Prettier                |
| `npm run typecheck`     | TypeScript              |
| `npm run test`          | Unit and smoke tests    |
| `npm run test:coverage` | Coverage report         |
| `npm run build`         | Static export to `out/` |

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Changelog](CHANGELOG.md)

## License

MIT. See [LICENSE](LICENSE).

For remote configuration, see [Repository setup](docs/REPOSITORY_SETUP.md).

[Live website](https://utilo-ivory.vercel.app/)
