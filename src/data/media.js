/**
 * Static media lives under `public/assets/`:
 *
 *   hero/          Site hero background
 *   about/         Optional portrait (About uses education cutout)
 *   education/     Academic photo cutout
 *   experience/    Internship proof images
 *   projects/      Project cover screenshots
 *   achievements/  Hackathon cards (+ banner/ carousel)
 *   certificates/  Credential scans & SVG placeholders
 *   resume/        Resume PDF
 *   placeholders/  Unused fallback art (optional)
 */
const BASE = import.meta.env.BASE_URL;

export function asset(path) {
  const normalized = path.replace(/^\/+/, "").replace(/^assets\//, "");
  return `${BASE}assets/${normalized}`;
}

export default asset;