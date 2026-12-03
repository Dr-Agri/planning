# Financial Model Discussion Page

## Overview

The public page is available at:

`https://dr-agri.github.io/planning/financial-model/`

It renders full model details from markdown and shows a separate discussion-phase table.

## Source files

- **Page template:** `docs/financial-model.html`
- **Main model content:** `docs/financial-model-source.md`
- **Discussion phases table:** `docs/_data/discussion_phases.yml`

## Where to update discussion phases

Edit `docs/_data/discussion_phases.yml`.

Example pattern:
- Phase 1: farmers 0-100
- Phase 2: farmers 101-500
- Phase 3: farmers 501-2000
- Phase 4: farmers 2001+

Each phase row supports:
- `phase`
- `farmers`
- `focus`
- `exit_criteria`
- `notes`

## Publish updates

```bash
cd /Users/ruchirchaturvedi/dev/planning
git add docs/financial-model.html docs/financial-model-source.md docs/_data/discussion_phases.yml
git commit -m "Update financial model discussion page"
git push
```

GitHub Pages usually updates the live page within 2-5 minutes.
