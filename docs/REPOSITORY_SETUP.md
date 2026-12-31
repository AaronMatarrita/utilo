# Repository setup

The local repository is the source of truth for the initial configuration.
The following remote settings are prepared for when the owner chooses to
publish the repository.

## GitHub

- Repository: `utilo`, public, default branch `main`.
- Description: Privacy-first web application featuring everyday digital tools.
- Enable issues and GitHub Actions. Keep wiki and discussions disabled initially.
- Enable merge commits and squash merges. Disable rebase merging.
- Keep automatic head-branch deletion disabled to protect permanent branches
  during promotions. Delete temporary branches after merging.
- Enable dependency graph, Dependabot alerts and security updates, secret
  scanning, push protection and private vulnerability reporting when available.
- Use advanced CodeQL workflow from `.github/workflows/codeql.yml`.
- Create labels and milestones from the JSON files in
  `.github/repository-settings/`.
- Create issues from the tasks in [ROADMAP.md](ROADMAP.md).

After pushing the initial branches, run CI and open a draft PR from develop
to staging after adding a legitimate Foundation change. Validate that
`Quality checks` and `Pull request conventions` appear before configuring
required checks. Apply the branch and tag rulesets prepared in
`.github/repository-settings/rulesets/` through the GitHub UI or API. Checks
must be associated with GitHub Actions as their expected source when possible.

Use zero required approvals while the project has one maintainer. Manually
review staging previews before a production PR. When promoting production
fixes back into develop, use a merge commit to preserve shared ancestry.

## Vercel

- Import the repository when ready to publish.
- Set the production deployment branch to `main`.
- Use `develop`, `staging` and temporary branches as preview deployments.
- Framework: Next.js, Node.js 24.x, npm install command `npm ci`.
- Build command: `npm run build`. Next.js static export writes to `out/`.
- Choose the available production subdomain within `vercel.app`.
- Verify HTTPS and branch preview URLs.

The foundation landing page and robots metadata prevent indexing until the
first public preview. Remove the noindex and disallow directives as part of
the first release after real content and metadata are ready.

## Release

The initial repository is version 0.0.0, with no release tag.
Use `v0.1.0` for P0 and `v1.0.0` for the complete initial catalog.
Only publish a GitHub Release after verifying the matching deployed commit.
