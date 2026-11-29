import '@infiniteuny/infinity-ui/styles/globals.css';
import { APP, FONTS, SYMBOLS } from '@config';
import {
  ApplicationDto,
  ApplicationMapper,
  SessionDto,
  SessionMapper,
} from '@infiniteuny/infinity-infrastructure/dtos';
import { GetApplications, GetSession } from '@infiniteuny/infinity-application';
import { GoogleTagManager } from '@next/third-parties/google';
import { InitColorSchemeScript } from '@mui/material';
import { InternalFooter, InternalHeader } from '@app/presentation/components/internal/shared';
import { InternalStoreProvider } from '@app/presentation/components/internal/shared/store-provider';
import { match } from 'effect/Either';
import { Metadata } from 'next';
import { MuiSetup, SkipToContentButton } from '@infiniteuny/infinity-ui';
import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { serverContainer } from '@app/server-injection';
import { sortApplications } from '@infiniteuny/infinity-utils';
import { ToastProvider } from '@app/presentation/components/shared/toast-provider';

type Props = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: {
    default: `Dashboard - ${APP.site.title}`,
    template: `%s - ${APP.site.title}`,
  },
  description: APP.site.description,
};

export default async function InternalLayout({ children }: Props) {
  const getSession = serverContainer.get<GetSession>(SYMBOLS.GetSession);
  const getApplications = serverContainer.get<GetApplications>(SYMBOLS.GetApplications);

  const [sessionResult, applicationsResult] = await Promise.all([
    getSession.execute(),
    getApplications.execute({ perPage: 100 }).catch(() => null),
  ]);

  const session = match(sessionResult, {
    onLeft: () => {
      redirect('/login');
    },
    onRight: (session) => session,
  });

  const applications = applicationsResult
    ? match(applicationsResult, {
        onLeft: () => [],
        onRight: ([data]) =>
          sortApplications(data).map(
            (app) => ApplicationMapper.fromDomainToDto(app) as ApplicationDto,
          ),
      })
    : [];

  return (
    <html
      lang={APP.site.locale}
      className={`${FONTS.sans.variable} ${FONTS.mono.variable}`}
      suppressHydrationWarning
    >
      <body id="__next" className="bg-(--m3-palette-surfaceContainer-main)">
        <InitColorSchemeScript attribute="class" modeStorageKey="theme-mode" />
        <MuiSetup>
          <InternalStoreProvider
            session={SessionMapper.fromDomainToDto(session) as SessionDto}
            applications={applications}
          >
            <SkipToContentButton />
            <InternalHeader />
            {children}
            <InternalFooter />
          </InternalStoreProvider>
          <ToastProvider />
        </MuiSetup>
      </body>
      <GoogleTagManager gtmId={APP.site.gtmId} />
    </html>
  );
}
