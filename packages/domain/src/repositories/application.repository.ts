import { Either } from 'effect/Either';
import { Application, PaginationOptions } from '../entities';

export interface ApplicationRepository {
  getApplications(
    paginationOptions?: PaginationOptions,
    abortSignal?: AbortSignal,
    token?: string,
  ): Promise<Either<[Application[], PaginationOptions], Error>>;
}
