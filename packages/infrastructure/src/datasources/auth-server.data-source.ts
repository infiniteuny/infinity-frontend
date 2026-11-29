import { APIError } from 'better-auth';
import { betterAuth, BetterAuthOptions } from 'better-auth/minimal';
import { createAuthMiddleware } from 'better-auth/api';
import { customSession, genericOAuth } from 'better-auth/plugins';
import { getAccountCookie } from 'better-auth/cookies';
import { GetUsersWithToken, GetUserPermissionsWithToken } from '@infiniteuny/infinity-application';
import { match } from 'effect/Either';
import { nextCookies } from 'better-auth/next-js';
import { Redis } from 'ioredis';
import { redisStorage } from '@better-auth/redis-storage';

export type AuthServerDataSource = ReturnType<typeof authServerDataSourceImpl>;

const isCIBuild = process.env.CI === 'true' || process.env.CI === '1';

const additionalOptions = {
  user: {
    additionalFields: {
      internalId: {
        type: 'string',
        input: true,
      },
      username: {
        type: 'string',
        input: true,
      },
      permissions: {
        type: 'string[]',
        input: true,
      },
    },
  },
} satisfies BetterAuthOptions;

const createRedisClient = () => {
  if (isCIBuild) return undefined;

  const sentinelHosts = process.env.REDIS_SENTINEL_HOSTS;

  if (sentinelHosts) {
    const sentinels = sentinelHosts.split(',').map((host) => {
      const [hostname, port] = host.trim().split(':');
      return {
        host: hostname,
        port: port ? parseInt(port, 10) : 26379,
      };
    });

    return new Redis({
      sentinels,
      name: process.env.REDIS_SENTINEL_NAME || 'mymaster',
      password: process.env.REDIS_PASSWORD,
      sentinelPassword: process.env.REDIS_SENTINEL_PASSWORD,
      role: 'master',
      sentinelRetryStrategy: (times) => Math.min(times * 10, 1000),
      sentinelReconnectStrategy: () => 60000,
      failoverDetector: true,
      db: process.env.REDIS_DB ? parseInt(process.env.REDIS_DB, 10) : 0,
    });
  }

  const redisHost = process.env.REDIS_HOST;

  if (redisHost) {
    return new Redis({
      host: redisHost,
      port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT, 10) : 6379,
      password: process.env.REDIS_PASSWORD,
      db: process.env.REDIS_DB ? parseInt(process.env.REDIS_DB, 10) : 0,
    });
  }

  return undefined;
};

export const authServerDataSourceImpl = (
  getUsers: GetUsersWithToken,
  getUserPermissions: GetUserPermissionsWithToken,
) => {
  const redis = createRedisClient();

  return betterAuth({
    ...additionalOptions,
    secret: isCIBuild ? 'some-ci-default-secret-please-change' : process.env.BETTER_AUTH_SECRET!,
    baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:3000',
    basePath: '/auth',
    secondaryStorage: redis
      ? redisStorage({
          client: redis,
          keyPrefix: 'auth:',
        })
      : undefined,
    session: {
      expiresIn: 2 * 60 * 60, // 2 hours
      updateAge: 10 * 60, // 10 minutes
      cookieCache: redis
        ? {
            enabled: false,
            maxAge: 2 * 60 * 60,
            refreshCache: false,
          }
        : {
            enabled: true,
            maxAge: 2 * 60 * 60,
            strategy: 'jwe',
            refreshCache: true,
          },
    },
    account: {
      storeStateStrategy: 'cookie',
      storeAccountCookie: true,
      accountLinking: {
        enabled: false,
      },
    },
    plugins: [
      genericOAuth({
        config: [
          {
            providerId: 'infinite-sso',
            clientId: process.env.BETTER_AUTH_INFINITE_SSO_ID!,
            clientSecret: process.env.BETTER_AUTH_INFINITE_SSO_SECRET!,
            discoveryUrl: process.env.BETTER_AUTH_INFINITE_SSO_DISCOVERY_URL!,
            requireIdTokenVerification: true,
            scopes: ['openid', 'email', 'profile', 'offline_access', 'goauthentik.io/api'],
            accessType: 'offline',
            getUserInfo: async (tokens) => {
              const idTokenPayload = tokens.idToken?.split('.')[1];

              if (!idTokenPayload) {
                throw new APIError('UNAUTHORIZED', { message: 'ID token not found' });
              }

              const idTokenData = JSON.parse(
                Buffer.from(idTokenPayload, 'base64url').toString('utf-8'),
              );
              const id = idTokenData.sub;
              const email = idTokenData.email;

              if (typeof id !== 'string' || id.trim() === '') {
                throw new APIError('UNAUTHORIZED', { message: 'Subject not found in ID token' });
              }

              if (!email || email.trim() === '') {
                throw new APIError('UNAUTHORIZED', {
                  message: 'Email claim not found in ID token',
                });
              }

              const usersResult = await getUsers.execute(
                undefined,
                { emailAddress: email },
                undefined,
                undefined,
              );

              const [users] = match(usersResult, {
                onLeft: (error) => {
                  throw new APIError('UNAUTHORIZED', {
                    message: 'Failed to fetch user with email from ID token',
                    cause: error,
                  });
                },
                onRight: (result) => result,
              });

              if (users.length !== 1) {
                throw new APIError('UNAUTHORIZED', {
                  message: `Expected to find exactly one user with email ${email}, but found ${users.length} user(s).`,
                });
              }

              const user = users[0];
              const userPermissionsResult = await getUserPermissions.execute(
                user.id,
                ['nested'],
                undefined,
                tokens.accessToken ?? '',
              );

              const userPermissions = match(userPermissionsResult, {
                onLeft: (error) => {
                  throw new APIError('UNAUTHORIZED', {
                    message: 'Failed to fetch user permissions',
                    cause: error,
                  });
                },
                onRight: (result) => result,
              });

              return {
                sub: id,
                internalId: user.id,
                name: user.name,
                username: user.username,
                email: email,
                emailVerified: true,
                permissions: userPermissions.map((userPermission) => userPermission.name),
              };
            },
            mapProfileToUser: (profile) => ({
              internalId: profile.internalId,
              name: profile.name,
              username: profile.username,
              permissions: profile.permissions,
            }),
          },
        ],
      }),
      customSession(async ({ user, session }, ctx) => {
        const account = await getAccountCookie(ctx);

        return {
          session,
          user,
          account,
        };
      }, additionalOptions),
      nextCookies(),
    ],
    hooks: {
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== '/sign-out') return;

        const returned = ctx.context.returned as
          { success?: boolean; url?: string; redirect?: boolean } | undefined;

        if (!returned?.success || returned.url) return;

        const account = await getAccountCookie(ctx);
        const provider = account
          ? ctx.context.socialProviders.find((p) => p.id === account.providerId)
          : undefined;

        if (!provider?.createEndSessionURL) return;

        try {
          const body = ctx.body as
            { callbackURL?: string; disableRedirect?: boolean; state?: string } | undefined;
          const postLogoutRedirectURI = body?.callbackURL
            ? new URL(body.callbackURL, ctx.context.baseURL).toString()
            : undefined;

          const url = await provider.createEndSessionURL({
            idToken: account?.idToken,
            postLogoutRedirectURI,
            state: body?.state,
          });

          if (!url) return;

          const shouldRedirect = !body?.disableRedirect;
          if (shouldRedirect) {
            ctx.setHeader('Location', url.toString());
          }

          return ctx.json({
            success: true,
            url: url.toString(),
            redirect: shouldRedirect,
          });
        } catch (error) {
          ctx.context.logger.error(
            `Failed to create logout URL for provider "${account?.providerId}"`,
            error,
          );
          return;
        }
      }),
    },
    disabledPaths: [
      '/error',
      '/ok',
      '/sign-up/email',
      '/sign-in/email',
      '/link-social',
      '/callback/:id',
      '/change-password',
      '/request-password-reset',
      '/reset-password',
      '/reset-password/:token',
      '/verify-password',
      '/change-email',
      '/send-verification-email',
      '/verify-email',
      '/list-accounts',
      '/unlink-account',
      '/account-info',
      '/update-user',
      '/delete-user',
      '/delete-user/callback',
      '/list-sessions',
      '/update-session',
      '/revoke-session',
      '/revoke-sessions',
      '/revoke-other-sessions',
      '/refresh-token',
    ],
    onAPIError: {
      errorURL: '/login',
    },
    advanced: {
      cookiePrefix: 'auth',
      database: {
        generateId: 'uuid',
      },
    },
  });
};
