export function resolveUrl(url?: string | null, baseUrl?: string): string | null {
  if (!url) {
    return null;
  }

  if (!baseUrl) {
    return url;
  }

  try {
    return new URL(url, baseUrl).toString();
  } catch {
    return url;
  }
}
