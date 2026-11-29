'use client';

import {
  ApplicationDto,
  ApplicationMapper,
  SessionDto,
  SessionMapper,
} from '@infiniteuny/infinity-infrastructure/dtos';
import { clientContainer } from '@app/client-injection';
import { createInternalStore } from '@app/presentation/stores';
import { GetSidebarExtendedState } from '@infiniteuny/infinity-application';
import { InternalStoreContext } from './store-context';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { sortApplications } from '@infiniteuny/infinity-utils';
import { SYMBOLS } from '@infiniteuny/infinity-domain';

type Props = {
  session: SessionDto;
  applications: ApplicationDto[];
  children: ReactNode;
};

export function InternalStoreProvider({ session, applications, children }: Props) {
  const [store] = useState(() => {
    const getSidebarExtendedState = clientContainer.get<GetSidebarExtendedState>(
      SYMBOLS.GetSidebarExtendedState,
    );

    return createInternalStore({
      sidebarExtended: getSidebarExtendedState.execute(),
      session: SessionMapper.fromDtoToDomain(session),
      applications: sortApplications(applications.map(ApplicationMapper.fromDtoToDomain)),
    });
  });

  const prevSessionRef = useRef(session);
  const prevApplicationsRef = useRef(applications);

  useEffect(() => {
    if (prevSessionRef.current === session) return;
    prevSessionRef.current = session;
    store.getState().setSession(SessionMapper.fromDtoToDomain(session));
  }, [store, session]);

  useEffect(() => {
    if (prevApplicationsRef.current === applications) return;
    prevApplicationsRef.current = applications;
    store
      .getState()
      .setApplications(sortApplications(applications.map(ApplicationMapper.fromDtoToDomain)));
  }, [store, applications]);

  return <InternalStoreContext.Provider value={store}>{children}</InternalStoreContext.Provider>;
}
