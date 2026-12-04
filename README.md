# T Rama Krishna – Portfolio

Personal portfolio of **T Rama Krishna (Tatipaka Rama Krishna)**, Full Stack & Python Backend Software Engineer.

**Live:** https://t-r-krishna.vercel.app

![Portfolio preview](public/og-image.png)

## Architecture

Single-page React 18 + TypeScript app built with Vite and styled with Tailwind CSS, deployed as static files on Vercel. The contact form sends mail client-side through EmailJS, so there is no backend.

## Highlights

- Featured projects: Employee Attendance & Analytics API, Offline Reconciliation Agent, KeyFlow, Food Delivery Platform (Zomato Clone), Spotter
- SEO: canonical URL, Open Graph/Twitter cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml` and a static crawler fallback in `index.html`
- Downloadable resume, experience, skills, focus areas and contact form

## Run locally

```bash
git clone https://github.com/tramakrishna3012/My_Portfolio.git
cd My_Portfolio
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # type-check + production build into dist/
```

## Updating content

| What | Where |
|---|---|
| Projects | `src/components/portfolio/data/data.tsx` (leave `liveUrl` empty when there is no working demo) |
| About text | `src/components/about/about.tsx` |
| Experience | `src/components/experience/` |
| Resume PDF | `src/assets/T.Rama_Krishna.pdf` |
| SEO tags, structured data | `index.html`, `public/robots.txt`, `public/sitemap.xml` |

## Credits

UI adapted from [Rayyan9477's React portfolio template](https://github.com/Rayyan9477).

## Contact

[LinkedIn](https://www.linkedin.com/in/t-rama-krishna/) · [GitHub](https://github.com/tramakrishna3012) · [tramakrishna3012@gmail.com](mailto:tramakrishna3012@gmail.com)
