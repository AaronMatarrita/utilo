# Contributing

Use Node.js 24 LTS, npm and `npm ci`. Keep changes focused and documented in English.

## Branches

| Branch       | Purpose                 |
| ------------ | ----------------------- |
| main         | Stable releases         |
| staging      | Release validation      |
| develop      | Integration             |
| feature/*    | Features                |
| fix/*        | Bug fixes               |
| hotfix/*     | Urgent production fixes |
| chore/*      | Maintenance             |
| docs/*       | Documentation           |
| dependabot/* | Dependency updates      |

Start ordinary work on a temporary branch from develop. Use issue IDs in branch
names when available, e.g. `feature/12-word-counter`.
Open feature, fix, chore, docs and ordinary dependency PRs into develop.
Promote develop to staging, then staging to main. Squash ordinary temporary branches and use merge commits for promotions
between permanent branches and urgent production hotfixes. Delete temporary
branches after merging.

Urgent production fixes start from main. Dependabot security PRs can also target
main. Propagate production fixes to staging and develop through PRs. Resolve
conflicts promptly to retain a common integration history.

## Commits and pull requests

Use Conventional Commits: `type(scope): description`. Supported types include
feat, fix, docs, style, refactor, perf, test, build, ci, chore and revert.

PRs require a conventional title, summary, related issue where applicable,
validation and screenshots for UI changes. Mark incomplete PRs as drafts.
GitHub requires passing CI, resolved conversations and up-to-date branches.
While maintained by one developer, required human approvals are zero.
For issues tracked in develop, update their status manually if GitHub keeps
them open after merging.

## Release procedure

Validate staging and open staging → main. Update the version in package.json
and package-lock.json and prepare CHANGELOG.md before promotion. Verify the
production deployment for the merged commit, create a v-prefixed SemVer tag
on that commit and publish the GitHub Release with release notes.
Synchronize release changes back into develop.
