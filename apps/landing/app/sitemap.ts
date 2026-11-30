import { APP, SYMBOLS } from '@config';
import { CompetitionInstance } from '@infiniteuny/infinity-domain';
import { GetCompetitionInstances } from '@infiniteuny/infinity-application';
import { isRight } from 'effect/Either';
import type { MetadataRoute } from 'next';
import { serverContainer } from '@app/server-injection';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 100;
const MAX_PAGES = 50;

async function fetchAllCompetitionInstances(): Promise<CompetitionInstance[]> {
  const getCompetitionInstances = serverContainer.get<GetCompetitionInstances>(
    SYMBOLS.GetCompetitionInstances,
  );

  const instances: CompetitionInstance[] = [];
  const seenIds = new Set<string>();
  let cursor: string | undefined;

  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const result = await getCompetitionInstances.execute(
        undefined,
        undefined,
        { startDate: 'DESC' },
        { perPage: PAGE_SIZE, cursor },
        undefined,
        false,
      );

      if (!isRight(result)) {
        break;
      }

      const [items, pagination] = result.right;
      for (const item of items) {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          instances.push(item);
        }
      }

      if (!pagination.nextCursor || pagination.nextCursor === cursor || items.length === 0) {
        break;
      }

      cursor = pagination.nextCursor;
    }
  } catch {
    // Fallback to collected instances so static sitemap routes still render
  }

  return instances;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || APP.site.url).replace(/\/+$/, '');
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/competitions`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/achievements`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/core-teams`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/community-group-admins`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/members/verify`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const competitionInstances = await fetchAllCompetitionInstances();
  const competitionRoutes: MetadataRoute.Sitemap = competitionInstances.map((instance) => {
    const lastModified = !Number.isNaN(instance.updatedAt.getTime())
      ? instance.updatedAt
      : !Number.isNaN(instance.createdAt.getTime())
        ? instance.createdAt
        : now;

    return {
      url: `${baseUrl}/competitions/${encodeURIComponent(instance.id)}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.7,
    };
  });

  return [...staticRoutes, ...competitionRoutes];
}
