# Static assets layout

All portfolio images and downloads are served from `public/media/` (copied to `dist/media/` on build). Vite JS/CSS lives in `dist/bundled/`.

| Folder | Purpose |
|--------|---------|
| `hero/` | Hero section background photo |
| `about/` | About section portrait |
| `education/` | Education cutout / academic photo |
| `experience/` | Internship certificate or proof images |
| `projects/` | One cover image per project (png/jpg) |
| `achievements/` | Hackathon card photos |
| `achievements/banner/` | Hackathon marquee slides (ordered `01-…`–`08-…`) |
| `certificates/` | Certificate scans and placeholder SVGs |
| `resume/` | Resume PDF for optional local mirror |
| `placeholders/` | Fallback SVG/PNG not wired in data yet |

Use `asset("projects/my-cover.png")` from `src/data/media.js` in code — do not hardcode `/Portfolio/` paths.