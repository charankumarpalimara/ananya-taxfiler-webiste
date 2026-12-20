import { API_BASE_URL } from '../config/api';

/**
 * Resolves a backend-relative asset/upload path (e.g. "/uploads/123.png")
 * against the API origin, while passing through absolute, blob, and data URLs.
 */
export function resolveImageUrl(url?: string | null): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  const base = API_BASE_URL.replace(/\/api\/?$/, '');
  return `${base}${url.startsWith('/') ? '' : '/'}${url}`;
}
