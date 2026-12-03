# Financial Model Page - Quick Start Guide

## 🚀 Get Started in 2 Minutes

### 1. Deploy Your Changes
```bash
cd /Users/ruchirchaturvedi/dev/planning
git add .
git commit -m "Add financial model discussion page"
git push
```

### 2. Wait for GitHub Pages to Rebuild
- Usually takes 2-3 minutes
- You'll receive an email when it's ready

### 3. Visit Your Page
```
https://your-domain.com/financial-model/
```

### 4. Share with Partners
Just send them the URL! They can:
- Open in any browser
- View on any device
- No special software needed
- No login required

---

## 📱 What Partners See

A clean, professional page showing:
- Your financial model structure
- All cost categories and drivers
- Yellow-highlighted "Input needed" cells
- Clickable sections to expand/collapse
- Perfect for discussion and feedback

---

## ✏️ Updating the Model

Whenever you want to change the financial model:

1. **Edit the file**
   ```
   financial model.md
   ```

2. **Push your changes**
   ```bash
   git add "financial model.md"
   git commit -m "Update financial assumptions"
   git push
   ```

3. **Page updates automatically** (2-3 minutes)

Partners just reload the page to see your updates!

---

## 💡 Tips for Success

### For Your Discussions:
- Ask partners: "Which sections need more detail?"
- Point to yellow cells: "These are where we need input"
- Use screen sharing: "Let's walk through each section"
- Mobile review: "Take this link and review on your phone"

### For Updates:
- Keep one "master" version in `financial model.md`
- Add a date/version in the status line
- Use clear table headers
- Highlight "Input needed" in table cells

### For Better Data:
- Share the link: "Please review and suggest numbers"
- Collect feedback: "What should this cost?"
- Update incrementally: Small changes are easier to track
- Version control: Git history shows all changes

---

## 🎯 Sharing Email Template

```
Subject: Review our Financial Model - AgriScan AI

Hi [Partner Name],

I'd like to share and discuss our financial model with you.
You can view it here (works on any device):

👉 https://your-domain.com/financial-model/

As you review, please consider:
1. Which assumptions look right?
2. What numbers should we adjust?
3. Where can you provide input?

I'll update it based on your feedback.
Feel free to reach out with questions!

Best regards,
[Your Name]
```

---

## 🔗 Key Links

- **Page URL**: `/financial-model/`
- **Source File**: `financial model.md`
- **Configuration**: `docs/_config.yml`
- **Styling**: `docs/assets/css/agriscan.css`
- **Documentation**: `FINANCIAL_MODEL_PAGE.md`

---

## ❓ Common Questions

**Q: How often does the page update?**
A: It updates when you push changes (2-3 minutes for GitHub Pages to rebuild)

**Q: Can partners edit the page?**
A: No, it's read-only. You control updates via GitHub.

**Q: Does it work without internet?**
A: Once loaded, it works offline (cached by browser).

**Q: What if the page doesn't load?**
A: Clear your browser cache and reload. Check GitHub Actions for build errors.

**Q: Can I customize the design?**
A: Yes! Edit `docs/financial-model.html` and `docs/assets/css/agriscan.css`

---

## ✓ You're Done!

Your financial model is now ready for collaborative discussions with partners.

Just share the link and start your conversations! 🎉
