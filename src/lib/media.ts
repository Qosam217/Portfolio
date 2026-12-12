const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
const mediaBucket =
  import.meta.env.VITE_SUPABASE_MEDIA_BUCKET?.trim() || 'portfolio-media';

/**
 * Resolves a media path to a public Supabase Storage URL when configured,
 * or falls back to a local public asset path under `/assets/...`.
 * Absolute http(s) URLs are returned as-is.
 */
export function resolveMediaUrl(path?: string): string | undefined {
  if (!path) return undefined;
  const trimmed = path.trim();
  if (!trimmed) return undefined;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalized = trimmed.replace(/^\/+/, '');

  if (supabaseUrl) {
    return `${supabaseUrl}/storage/v1/object/public/${mediaBucket}/${normalized}`;
  }

  return `/assets/${normalized}`;
}
