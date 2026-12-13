/// <reference types="astro/client" />

const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a site-relative path. Directory paths include their trailing slash. */
export function sitePath(path: `/${string}`): string {
  const localPath = path.replace(/^\/+/, '/');
  if (base && localPath.startsWith(`${base}/`)) return localPath;
  return `${base}${localPath}`;
}
