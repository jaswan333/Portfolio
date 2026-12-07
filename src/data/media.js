/**
 * Static media lives under `public/media/` (copied to `dist/media/` on build).
 *
 *   hero/          Hero photo (also bundled copy in src/assets for cache hash)
 *   about/         About portrait
 *   education/     Academic cutout
 *   experience/    Internship proof
 *   projects/      Project covers
 *   achievements/  Hackathon cards (+ banner/)
 *   certificates/  Credential scans
 *   resume/        Resume PDF
 *   placeholders/  Optional fallback art
 */
const BASE = import.meta.env.BASE_URL;

export function asset(path) {
  const normalized = path.replace(/^\/+/, "").replace(/^(media|assets)\//, "");
  return `${BASE}media/${normalized}`;
}

export default asset;