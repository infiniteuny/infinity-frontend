function getApplicationPriority(app: { name: string; launchUrl: string | null }): number {
  if (app.launchUrl) {
    try {
      const hostname = new URL(app.launchUrl).hostname.toLowerCase();
      if (hostname === 'dash.infiniteuny.id') return 0;
      if (hostname === 'docs.infiniteuny.id') return 1;
      if (hostname === 'unyku.id' || hostname === 'www.unyku.id') return 2;
    } catch {
      // Ignore invalid URLs and fall back to name matching
    }
  }

  const normalizedName = app.name.trim().toLowerCase();
  if (normalizedName === 'dashboard' || normalizedName === 'infinite dashboard') return 0;
  if (
    normalizedName === 'docs' ||
    normalizedName === 'infinite docs' ||
    normalizedName === 'outline'
  ) {
    return 1;
  }
  if (normalizedName === 'unyku') return 2;

  return 3;
}

export function sortApplications<T extends { name: string; launchUrl: string | null }>(
  applications: readonly T[],
): T[] {
  return [...applications].sort((a, b) => getApplicationPriority(a) - getApplicationPriority(b));
}
