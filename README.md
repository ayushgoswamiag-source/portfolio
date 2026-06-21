# Aayush — Developer Portfolio

A responsive personal portfolio website built with **React** and **Vite** to showcase my
projects, skills, and resume. The site is optimized for production with code splitting,
lazy-loaded images and sections, and minified assets.

🔗 **Live site:** _add your deployed URL here_
📁 **Repository:** _add your GitHub repo URL here_

---

## ✨ Features

- Clean, modern, single-page design with smooth-scroll navigation
- Five sections: **About Me**, **Projects**, **Skills**, **Resume**, **Contact**
- Fully **responsive** — adapts from large desktops down to mobile (with a hamburger menu)
- **Lazy loading** of below-the-fold sections (`React.lazy` + `Suspense`) and images (`loading="lazy"`)
- Production build with **minified** JavaScript and CSS (handled by Vite/Rollup)
- Accessible: keyboard focus styles and `prefers-reduced-motion` respected

---

## 🛠 Tech Stack

| Area        | Tools                                  |
| ----------- | -------------------------------------- |
| Framework   | React                                  |
| Build tool  | Vite                                   |
| Styling     | CSS3 (custom design system, no UI kit) |
| Fonts       | Space Grotesk + Inter (Google Fonts)   |
| Deployment  | Vercel / Netlify / GitHub Pages        |

---

## 📂 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Sticky nav + responsive hamburger menu
│   ├── Hero.jsx        # Hero + About Me sections
│   ├── Projects.jsx    # Project cards (lazy-loaded images)
│   ├── Skills.jsx      # Skills grouped by category
│   ├── Resume.jsx      # Resume highlights + download button
│   └── Contact.jsx     # Contact form + links + footer
├── App.jsx             # Lazy-loads sections with Suspense
├── index.css           # Global design system + responsive styles
└── main.jsx            # Vite entry point (unchanged)
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

---

## 🏗 Production Build

```bash
# Create an optimized production build in /dist
npm run build

# Preview the production build locally to verify it works
npm run preview
```

Vite automatically **minifies** the JS and CSS, hashes filenames for caching, and splits
the lazy-loaded sections into separate chunks so the initial page loads faster.

---

## ⚡ Performance Optimizations

- **Code splitting / lazy components** — `Projects`, `Skills`, `Resume`, and `Contact` are
  imported with `React.lazy()` and wrapped in `<Suspense>`, so their code is only downloaded
  when needed instead of being bundled into the initial load.
- **Lazy image loading** — every project image uses `loading="lazy"` with explicit
  `width`/`height` to avoid layout shift.
- **Minification** — `npm run build` minifies and tree-shakes all JS/CSS via Vite + Rollup.

---

## 🌐 Deployment

### Option A — Vercel (recommended, no CLI needed)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), **Add New → Project**, and import the repo.
3. Vercel auto-detects Vite. Confirm: **Build Command** `npm run build`, **Output Directory** `dist`.
4. Click **Deploy**. You get a live `*.vercel.app` URL with HTTPS/SSL out of the box.

### Option B — Netlify
1. Push the repo to GitHub.
2. On [netlify.com](https://netlify.com): **Add new site → Import an existing project**.
3. Set **Build command** `npm run build` and **Publish directory** `dist`.
4. Deploy — Netlify provisions a free SSL certificate automatically.

### Option C — GitHub Pages
1. In `vite.config.js`, set `base: '/<your-repo-name>/'`.
2. Install the helper: `npm install --save-dev gh-pages`.
3. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`.
4. Run `npm run deploy`, then enable Pages in the repo settings.

### Custom Domain + SSL
- In your host's dashboard (Vercel/Netlify), open **Domains**, add your custom domain, and
  update the DNS records (A / CNAME) at your registrar as instructed.
- SSL certificates are **issued and renewed automatically** by Vercel and Netlify once the
  domain is verified — no manual setup required.

---

## ✅ Testing Checklist

- [ ] Production build runs correctly via `npm run preview`
- [ ] All navigation links scroll to the correct section
- [ ] Contact form validates required fields
- [ ] **Responsive** layout verified on desktop, tablet, and mobile widths
- [ ] **Cross-browser** check on Chrome, Firefox, Safari, and Edge
- [ ] Images load lazily (visible in the Network tab as you scroll)

---

## 🧩 Challenges & Solutions

| Challenge | Solution |
| --------- | -------- |
| Initial bundle was loading all sections at once | Split the page with `React.lazy` + `Suspense` so each section is a separate chunk |
| Images delaying first paint | Added `loading="lazy"` and explicit dimensions to prevent layout shift |
| Navigation menu unusable on small screens | Built a CSS-driven hamburger menu that toggles with React state |
| Keeping the design consistent | Centralized colors, spacing, and type in CSS custom properties (`:root` tokens) |

---

## 📸 Screenshots

_Add screenshots of the deployed site here (desktop + mobile views)._

---

Built with ❤️ using React.
