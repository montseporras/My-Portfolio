# Montserrat Porras · Portfolio

🇬🇧 English · [🇦🇷 Español](README.es.md)

Personal portfolio of **Montserrat Porras**, systems analyst and web developer from Córdoba, Argentina. I build full-stack web products, I focus on automating processes with AI, and my goal is to specialize in **cybersecurity**.

![Portfolio preview](docs/preview.webp)

## Highlights

- **Three languages** (English, Spanish, Portuguese), switchable without reloading; the choice is remembered.
- **No frameworks and no build step:** plain HTML, CSS and JavaScript, so it loads fast and can be hosted anywhere (for example GitHub Pages).
- Animated **code-rain background** drawn on a canvas, and a **typing effect** on the name. Both respect `prefers-reduced-motion`.
- Responsive layout, keyboard-friendly focus styles and semantic HTML.
- Lightweight images (WebP, under 80 KB each).

## Projects featured

| Project | What it is | Stack | Status |
|---|---|---|---|
| **Castro Tornería** | Management system for an industrial machine shop: quotes, work orders and actual vs. planned cost tracking. Modular architecture, automated tests and development assisted by AI agents. | NestJS, TypeScript, Prisma, PostgreSQL, React, Docker, GitHub Actions, Python | In development |
| **A un click** | Directory of local shops and services in Córdoba: typo-tolerant search, geolocated map, news, owner portal and admin panel. | Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL + PostGIS, Docker | Dec 2026 |
| **Vitto Club** | Loyalty platform for a restaurant: points, levels, monthly missions and reward redemption, with panels for customers, cashiers and admins. | NestJS, TypeScript, Prisma, PostgreSQL, React, Tailwind CSS, GitHub Actions, Vercel | Dec 2026 |
| **FS** | Website with a custom CMS for a coaching brand: the owner manages services, resources, FAQ, media and SEO without touching code. | Next.js, React, TypeScript, Tailwind CSS, Supabase | Jun 2026 |
| **El Pana** | Full-stack ordering app for a food business: catalog, cart, delivery cost by neighborhood or distance on a map, orders via WhatsApp and an admin panel. | React, Vite, Node.js, Express | Dec 2025 |

> The source code of these projects is not part of this repository, and the screenshots belong to their respective owners.

## Project structure

```
.
├── index.html            # Single-page site
├── css/
│   └── styles.css        # All styles
├── js/
│   ├── main.js           # Translations, language switch, scroll effects
│   ├── background.js     # Code-rain canvas background
│   └── typing.js         # Typing effect for the name
├── assets/
│   ├── documents/        # Résumé (PDF)
│   ├── images/
│   │   ├── profile/      # Profile photo
│   │   └── projects/     # Project screenshots (WebP)
│   └── logos/            # Favicon
└── docs/
    └── preview.webp      # Image used in this README
```

## Run it locally

No installation needed. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Add or edit a project

1. Add a screenshot to `assets/images/projects/` (WebP, around 1400 px wide).
2. In `index.html`, duplicate a `<article class="project-card">` inside `#portfolio` and edit its image, title and technology icons.
3. For the three languages, add the matching `projectNType` and `projectNDescription` keys in `js/main.js` and reference them with `data-i18n`.

## Contact

- LinkedIn: [montserrat-porras](https://www.linkedin.com/in/montserrat-porras-493411218/)
- GitHub: [@montseporras](https://github.com/montseporras)
- Email: montseporrasss4@gmail.com

© 2026 Montserrat Porras. All rights reserved.
