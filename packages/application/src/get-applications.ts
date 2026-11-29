import type { ApplicationRepository, AuthRepository } from '@infiniteuny/infinity-domain';
import { Application, PaginationOptions, SYMBOLS } from '@infiniteuny/infinity-domain';
import { Either, isRight, left } from 'effect/Either';
import { inject, injectable } from 'inversify';
import { UseCase } from './use-case';

export type GetApplicationsParams = [
  paginationOptions?: PaginationOptions,
  abortSignal?: AbortSignal,
];

@injectable()
export class GetApplications implements UseCase<
  Promise<Either<[Application[], PaginationOptions], Error>>,
  GetApplicationsParams
> {
  private readonly applicationRepository: ApplicationRepository;
  private readonly authRepository: AuthRepository;

  public constructor(
    @inject(SYMBOLS.ApplicationRepository)
    applicationRepository: ApplicationRepository,
    @inject(SYMBOLS.AuthRepository)
    authRepository: AuthRepository,
  ) {
    this.applicationRepository = applicationRepository;
    this.authRepository = authRepository;
  }

  public async execute(
    paginationOptions?: PaginationOptions,
    abortSignal?: AbortSignal,
  ): Promise<Either<[Application[], PaginationOptions], Error>> {
    const accessTokenResult = await this.authRepository.getAccessToken();

    if (isRight(accessTokenResult)) {
      return await this.applicationRepository.getApplications(
        paginationOptions,
        abortSignal,
        accessTokenResult.right,
      );
    } else {
      return left(accessTokenResult.left);
    }
  }
}
