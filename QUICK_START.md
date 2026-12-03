# Financial Model Page - Quick Start

## URL to share

`https://dr-agri.github.io/planning/financial-model/`

## What to edit for discussion

1. **Main financial model content**  
   `docs/financial-model-source.md`

2. **Discussion phases (for example 0-100 farmers, 101-500, etc.)**  
   `docs/_data/discussion_phases.yml`

## Update flow

```bash
cd /Users/ruchirchaturvedi/dev/planning
# edit docs/financial-model-source.md and/or docs/_data/discussion_phases.yml
git add docs/financial-model-source.md docs/_data/discussion_phases.yml docs/financial-model.html
git commit -m "Update financial model discussion content"
git push
```

GitHub Pages rebuilds in ~2-5 minutes.
