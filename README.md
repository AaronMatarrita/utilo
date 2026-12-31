# Utilo — Everyday Digital Tools

Utilo is a privacy-first web application for everyday text, image, development,
document, productivity and data tasks. It is an independent portfolio project.

**Status:** Foundation in development. The public tool catalog is planned for the
first preview release.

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
