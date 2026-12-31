# Rajbeer Das: Portfolio

**[Live Site](https://rajbeer.vercel.app)** · **[Design System](DESIGN.md)** · **[Local Development](#local-development)**

My personal portfolio site, built with React 19, Vite 8, Tailwind CSS 3, GSAP, OGL, and Vercel serverless functions with Neon Postgres.

The design keeps things sharp: 0px corners, electric blue accents (`#0055FF` and `#3B82F6`), monospace headings, and WebGL/canvas backgrounds that tone themselves down on mobile and touch devices.

---

## Preview

| Desktop | Mobile |
| :---: | :---: |
| <img src="docs/preview-desktop.png" width="640" alt="Desktop preview" /> | <img src="docs/preview-mobile.png" width="185" alt="Mobile preview" /> |

<details>
<summary>Projects View</summary>

<br />

<img src="docs/projects-desktop.png" width="820" alt="Projects view" />

</details>

---

## Highlights

- Shaders clamp DPR, turn off hover/click effects on touch devices, and respect `prefers-reduced-motion` using [`useViewport.js`](src/hooks/useViewport.js).
- You can switch views with `1`, `2`, and `3`, and snap through projects on desktop with `↑`/`↓` or `j`/`k`.
- Theme colors live in [`tailwind.config.js`](tailwind.config.js). A `MutationObserver` on `<html>` keeps the shader colors and `<meta name="theme-color">` in sync when the theme class changes.
- The feedback modal validates input, checks a hidden honeypot field to block basic spam, and saves notes to Neon Postgres.

---

## Views & Navigation

The app uses hash routing (`#intro`, `#quals`, `#projects`) controlled by the dock in [`Navbar.jsx`](src/components/sections/Navbar.jsx):

| Key | Route | View | What's in it |
| :--- | :--- | :--- | :--- |
| `1` | `#intro` | **01 // Intro** | `FluidGlass` hero with typed subtitle, `DotGrid` fading into `Topography` on scroll, `ScrollFloat` bio, and `FlexCarousel` / `MobileInterestsCarousel` |
| `2` | `#quals` | **02 // Quals** | `Heatwave` shader, education (BS in Physics, IIT Kanpur), and skill tags |
| `3` | `#projects` | **03 // Projects** | `GhostFibers` shader with snap scrolling on desktop (`↑` / `↓` or `j` / `k`) and stacked cards on smaller screens |

---

## Tech Stack

- React 19, Vite 8, Tailwind CSS 3, PostCSS
- OGL (WebGL shaders), GSAP + ScrollTrigger, Canvas 2D
- Vercel serverless functions (`api/`) and `@neondatabase/serverless` (PostgreSQL)
- Oxlint 1
- Fonts: `JetBrains Mono`, `Space Grotesk`, `Work Sans`

---

## Project Structure

```text
├── api/
│   ├── feedback.js # POST /api/feedback, validates and saves notes
│   └── visit.js # POST /api/visit, logs basic visit info
├── public/ # icons and favicon
├── src/
│   ├── components/
│   │   ├── sections/ # Intro, Qualifications, Projects, Navbar, Footer
│   │   ├── ui/ # shaders, carousels, ProjectCard, diagrams, UI bits
│   │   └── FeedbackModal.jsx # feedback dialog / mobile sheet
│   ├── hooks/
│   │   ├── useDeviceLogger.js
│   │   └── useViewport.js # isMobile (≤767px), isCompact (≤1023px), isTouch
│   ├── App.jsx # routing, active shader, theme observer
│   ├── index.css
│   └── main.jsx
├── DESIGN.md # color and layout notes
├── tailwind.config.js
└── vite.config.js
```

---

## Local Development

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm

### Commands

```bash
git clone https://github.com/SmithSudo/PortfolioWebsite.git
cd PortfolioWebsite
npm install
npm run dev
```

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server (frontend only) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the built app locally |
| `npm run lint` | Run Oxlint |

---

## Serverless API & Environment Variables

The `api/` handlers run on Vercel with Neon Postgres and need one environment variable:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | For `api/` routes | Neon Postgres connection string |

Endpoints:
- `POST /api/feedback`: checks the message length and honeypot field, then inserts the note into Postgres.
- `POST /api/visit`: logs basic visit and device info.

`npm run dev` only runs the frontend. Without a Vercel-style runtime like `vercel dev` and `DATABASE_URL`, `/api/visit` fails quietly and submitting feedback shows an error.

<details>
<summary>Database Schema</summary>

Expected PostgreSQL tables:

- `feedback`: `post_slug`, `type`, `author_name`, `content`, `device_log_id`
- `device_logs`: `session_id`, `ip_address`, `country`, `region`, `city`, `latitude`, `longitude`, `page_path`, `user_agent`, `device_info`

</details>

---

## Design System

Colors, spacing, typography, and contrast rules are written down in [`DESIGN.md`](DESIGN.md). The site defaults to dark mode via `<html class="dark">`, with light and dark tokens configured in [`tailwind.config.js`](tailwind.config.js).

---

## Links

- **Live Site:** [rajbeer.vercel.app](https://rajbeer.vercel.app)
- **GitHub:** [SmithSudo](https://github.com/SmithSudo)
- **LinkedIn:** [Rajbeer Das](https://linkedin.com/in/rajbeer-das-ab15b1457/)

---

## License

No license file yet. Feel free to look around, just don't copy the site as your own.
