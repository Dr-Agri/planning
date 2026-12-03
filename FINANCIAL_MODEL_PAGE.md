# Financial Model Discussion Page

## Overview

A new public-facing page has been created to discuss your financial model with non-technical partners over the internet.

**URL:** `/financial-model/` (or `https://your-domain.com/financial-model/`)

## What It Does

The financial model page reads your `financial model.md` file and displays it in a beautiful, organized, discussion-friendly format featuring:

### Features

1. **Responsive Design**
   - Works perfectly on desktop, tablet, and mobile devices
   - Clean, professional appearance matching your AgriScan AI branding
   - Green color scheme consistent with your site

2. **Easy Navigation**
   - Quick navigation table of contents
   - Collapsible sections for easy browsing
   - Smooth scrolling

3. **Clear Structure**
   - Tables are automatically formatted with alternating row colors
   - Cells highlighting "Input needed" are highlighted in yellow
   - Blockquotes stand out for important notes
   - Hierarchical headings make the document easy to scan

4. **Discussion-Ready**
   - Share the link directly with partners
   - No technical knowledge required to view
   - Easy to reference specific sections
   - Mobile-friendly for reviewing on the go

## How Your Partners Use It

1. **Share the Link**
   - Send: `https://your-domain.com/financial-model/` to partners
   - No GitHub account or technical tools needed

2. **Review Together**
   - Partners can open the page in any browser
   - Sections collapse/expand for focused discussion
   - Easy to zoom in and read on any device

3. **Provide Feedback**
   - Partners note which sections need more data
   - You collect feedback and update the markdown file
   - Page automatically reflects your updates (after pushing to GitHub/rebuilding)

4. **Track Input Needs**
   - Yellow-highlighted cells show "Input needed"
   - Easy to identify what data is still required
   - Collaborate on filling in the financial figures

## Updating the Financial Model

### Process

1. **Edit locally**
   ```bash
   cd /Users/ruchirchaturvedi/dev/planning
   # Edit the financial model.md file in your editor
   ```

2. **Commit and push**
   ```bash
   git add "financial model.md"
   git commit -m "Update financial model with new cost data"
   git push
   ```

3. **Page updates automatically**
   - GitHub Pages rebuilds the site
   - Your partners see the updated version

### Markdown Format Tips

The page parses standard Markdown:

- **Headers**: Use `## ` and `### ` for sections
- **Tables**: Use standard Markdown tables
- **Blockquotes**: Use `> ` for callouts
- **Paragraphs**: Regular text paragraphs

Example table (automatically formatted):

```markdown
| Code | Head | Driver | Input needed |
|---|---|---|---|
| C1 | Setup | Lump sum | Lawyer quotes |
| C2 | Legal | Lump sum | Advisor quotes |
```

## Sharing with Partners

### Email Template

```
Subject: Financial Model Review - AgriScan AI

Dear [Partner Name],

I'd like to share and discuss our financial model with you.
You can review it here:

[URL]: https://your-domain.com/financial-model/

Please take a look and let me know:
1. Any sections you'd like more detail on
2. Which cost assumptions should we validate
3. Any inputs you can provide

The page works on any device - desktop, tablet, or mobile.
No special software or accounts needed.

Looking forward to your feedback!

Best regards,
[Your Name]
```

### Direct Discussion

The page is designed for discussion:
- **Screen sharing**: Perfect for virtual meetings
- **Printed**: Can be printed for in-person review
- **Mobile**: Partners can review on their phones anytime

## Technical Details

### How It Works

1. The page at `/financial-model/` is a Jekyll template
2. It has built-in JavaScript to fetch and parse `financial model.md`
3. The markdown is converted to formatted HTML on the fly
4. No server-side processing needed - works on GitHub Pages

### Files Changed

- **Created**: `docs/financial-model.html` - The new page
- **Modified**: `docs/index.html` - Added link to financial model page
- **Modified**: `docs/assets/css/agriscan.css` - Added styling for the financial model

### Browser Compatibility

Works on:
- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

## Customization

### Styling

The page uses your existing AgriScan color scheme:
- **Primary Green**: `#2d5016`
- **Text**: White and dark backgrounds
- **Highlights**: Gold for status badges

To customize colors, edit `docs/financial-model.html` and find the `<style>` section.

### Adding More Sections

The page automatically parses:
- Any markdown headers (H2, H3)
- Tables in standard markdown format
- Blockquotes
- Paragraphs

Just update `financial model.md` and push to see changes.

## Tips for Effective Discussions

1. **Keep sections focused** - One topic per section header
2. **Use blockquotes for decisions** - Highlight important frozen choices
3. **Highlight input needs** - Use "Input needed" in table cells to show gaps
4. **Add comments in markdown** - Use `> ` blockquotes to explain reasoning
5. **Date major versions** - Consider adding a date in the status to track versions

Example:
```markdown
**Status:** Heads only. Dated 2024-12-03. Awaiting: partner input on call volume assumptions.
```

## Troubleshooting

### Page shows "Error loading financial model"

**Cause**: File path issue

**Solution**:
1. Ensure `financial model.md` is in the root of the repository
2. Check that the filename matches exactly (case-sensitive on some systems)
3. For GitHub Pages deployment, it may take a few minutes to update

### Formatting looks off

**Cause**: Browser cache

**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
2. Try in an incognito/private window
3. Try a different browser

### Tables don't display correctly

**Cause**: Table format issue in markdown

**Solution**: Ensure tables have:
- Header row with `|---|---|---|` separator
- Each row starts and ends with `|`
- Consistent number of columns

## Support

For questions about how to use this page or update the financial model, refer to:
- Main README.md for general project info
- Jekyll documentation: https://jekyllrb.com/docs/
- Markdown guide: https://www.markdownguide.org/

---

**Created**: 2024
**Purpose**: Enable collaborative financial planning with non-technical partners
