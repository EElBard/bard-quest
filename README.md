# bard.quest

Personal & family homepage for **Ethan El Bard** and **Holly Randel** in Las Vegas, Nevada — deployed on Vercel at [bard.quest](https://bard.quest).

- **`/`** (`index.html`) — The Bard Household home base: Ethan (Product Manager & after-hours side quests), Holly's spotlight, tabbed directory of all side projects, and the 2027 Spring Faire wedding countdown.
- **`/holly`** (`holly.html`) — Holly Randel's dedicated portfolio wing for Children's Services Librarianship, youth & community programming, visual displays, and hands-on creative work.

## Structure

```text
bard-quest/
├── index.html               # Homepage (bard.quest)
├── holly.html               # Holly's Portfolio (bard.quest/holly)
├── 404.html                 # Custom 404 page
├── vercel.json              # cleanUrls & headers
├── assets/                  # Geometric SVG favicon (add real photos under assets/holly/ — no AI images)
├── data/
│   ├── projects.js          # Single source of truth for Ethan's side quests
│   └── holly-portfolio.js   # Single source of truth for Holly's portfolio collections
├── styles/
│   └── main.css             # Vanilla CSS design system (light-dark() parchment/ink theme)
└── scripts/
    └── app.js               # Theme toggle, accessible tabs, dynamic rendering & countdown
```

## Updating Content

### Adding or editing a side project
Edit [`data/projects.js`](data/projects.js) and add an entry to `SIDE_QUESTS` with `category: 'apps' | 'tabletop' | 'local'`. Pushing to `main` automatically deploys via Vercel.

### Populating Holly's portfolio (`/holly`)
1. Drop real photos into `assets/holly/` (e.g., `assets/holly/summer-storytime.jpg`).
2. Edit [`data/holly-portfolio.js`](data/holly-portfolio.js) and set `image: '/assets/holly/summer-storytime.jpg'`, update the title, summary, highlights, and change `status` (e.g., `'2026'` or `'Featured'`).

## Local Preview

Zero build step required — serve locally with any static server:

```bash
npx serve .
# or
python3 -m http.server 4173
```
