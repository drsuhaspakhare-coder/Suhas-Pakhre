/**
 * Resolves static asset paths relative to Vite's configured BASE_URL
 * so images load reliably both at domain root ("/") and on GitHub Pages
 * repository subpaths ("/repo-name/").
 */
export function resolveAssetUrl(src: string | null | undefined): string | null {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//')
  ) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRelative = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;

  return `${normalizedBase}${cleanRelative}`;
}
