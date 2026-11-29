import type { AuthentikCoreApiDataSource } from '../datasources/server';
import {
  Application,
  ApplicationRepository,
  PaginationOptions,
  SYMBOLS,
} from '@infiniteuny/infinity-domain';
import { Either, left, right } from 'effect/Either';
import { handleAuthentikError, resolveUrl } from '@infiniteuny/infinity-utils';
import { inject, injectable } from 'inversify';

@injectable()
export class ApplicationRepositoryImpl implements ApplicationRepository {
  public constructor(
    @inject(SYMBOLS.AuthentikCoreApiDataSource)
    private authentikCoreApiDataSource: AuthentikCoreApiDataSource,
  ) {}

  public async getApplications(
    paginationOptions?: PaginationOptions,
    abortSignal?: AbortSignal,
    token?: string,
  ): Promise<Either<[Application[], PaginationOptions], Error>> {
    try {
      const parsedPage =
        paginationOptions?.cursor != null
          ? Number.parseInt(paginationOptions.cursor, 10)
          : undefined;
      const page =
        parsedPage != null && !Number.isNaN(parsedPage) && parsedPage > 0 ? parsedPage : undefined;

      const response = await this.authentikCoreApiDataSource.coreApplicationsList(
        {
          page,
          pageSize: paginationOptions?.perPage,
        },
        async ({ init }) => ({
          ...init,
          signal: abortSignal,
          headers: {
            ...init.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }),
      );

      const baseUrl = process.env.NEXT_PUBLIC_AUTHENTIK_API_URL;
      const applicationsResponse = response.results.map((item) => {
        const lightIcon = resolveUrl(item.metaIconThemedUrls?.light, baseUrl);
        const darkIcon = resolveUrl(item.metaIconThemedUrls?.dark, baseUrl);
        const icon: Application['icon'] =
          lightIcon !== null || darkIcon !== null
            ? {
                light: lightIcon,
                dark: darkIcon,
              }
            : resolveUrl(item.metaIconUrl, baseUrl);

        return new Application(
          item.pk,
          item.name,
          item.metaDescription ?? '',
          resolveUrl(item.launchUrl, baseUrl),
          icon,
        );
      });

      const perPage =
        paginationOptions?.perPage ??
        (response.pagination.endIndex > 0 && response.pagination.startIndex > 0
          ? response.pagination.endIndex - response.pagination.startIndex + 1
          : response.results.length);

      const paginationOptionsResponse = new PaginationOptions(
        perPage,
        paginationOptions?.cursor,
        response.pagination.next > 0 ? String(response.pagination.next) : undefined,
        response.pagination.previous > 0 ? String(response.pagination.previous) : undefined,
      );

      return right([applicationsResponse, paginationOptionsResponse]);
    } catch (error) {
      return left(await handleAuthentikError(error));
    }
  }
}
