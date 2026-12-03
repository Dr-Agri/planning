# AgriScan AI Planning Hub

A public, read-only planning board backed by Markdown files. Visitors can review
the plan without a Git account; only people with repository write access can add
or update records.

## Publish with GitHub Pages

1. Set the repository visibility to **Public** so readers do not need a GitHub
   account.
2. In **Settings → Pages**, select **Deploy from a branch**.
3. Select `main` and the `/docs` folder.
4. Protect `main` and require pull requests if planning changes should be
   reviewed before publication.

GitHub Pages renders the Markdown records in `/docs/_plans` as a collaboration
board. The deployed site is static: it has no account system, database, or public
write endpoint.

## Update the plan

Each item is one Markdown file in
`/home/runner/work/planning/planning/docs/_plans`. Use a stable, kebab-case
filename and this front matter:

```yaml
---
title: Short, action-oriented title
status: Planned # Planned, In progress, or Done
priority: High # High, Medium, or Low
owner: Team or person
updated: 2026-12-03
---
```

Put the shared context, next steps, and decisions in the Markdown body. Keep
one unit of work in each file so reviews and history remain easy to follow.
Commit the file and open a pull request; a merge publishes the update.

The project stores only the non-sensitive planning information in the files.
Do not add credentials, personal contact details, or private commercial data.

## Preview locally

With Ruby, Jekyll, and the GitHub Pages gem installed:

```bash
cd docs
jekyll serve
```

Then visit `http://localhost:4000`.