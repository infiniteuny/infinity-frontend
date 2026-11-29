import { Configuration, CoreApi } from '@goauthentik/api';

const authentikConfiguration = new Configuration({
  basePath: process.env.NEXT_PUBLIC_AUTHENTIK_API_URL?.replace(/\/+$/, ''),
});

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AuthentikCoreApiDataSource extends CoreApi {}

export const authentikCoreApiDataSourceImpl: AuthentikCoreApiDataSource = new CoreApi(
  authentikConfiguration,
);
