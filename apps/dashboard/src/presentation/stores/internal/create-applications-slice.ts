import type { InternalStates, InternalActions } from '@app/presentation/stores';
import { Application } from '@infiniteuny/infinity-domain';
import { StateCreator } from 'zustand';

export interface InternalApplicationsStates {
  applications: Application[];
}

export interface InternalApplicationsActions {
  setApplications: (applications: Application[]) => void;
}

type InternalApplicationsSlice = StateCreator<
  InternalStates & InternalActions,
  [],
  [],
  InternalApplicationsStates & InternalApplicationsActions
>;

export function createInternalApplicationsSlice(
  ...[set]: Parameters<InternalApplicationsSlice>
): ReturnType<InternalApplicationsSlice> {
  return {
    applications: [],

    setApplications: (applications: Application[]) => set(() => ({ applications })),
  };
}
