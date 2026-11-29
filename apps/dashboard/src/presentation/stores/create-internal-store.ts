import { createStore } from 'zustand';
import {
  createInternalApplicationsSlice,
  createInternalSessionSlice,
  createInternalSidebarSlice,
  InternalApplicationsActions,
  InternalApplicationsStates,
  InternalSessionActions,
  InternalSessionStates,
  InternalSidebarActions,
  InternalSidebarStates,
} from '@app/presentation/stores/internal';

export type InternalStates = InternalSidebarStates &
  InternalSessionStates &
  InternalApplicationsStates;
export type InternalActions = InternalSidebarActions &
  InternalSessionActions &
  InternalApplicationsActions;
export type InternalStoreApi = ReturnType<typeof createInternalStore>;

export function createInternalStore(initStates?: Partial<InternalStates>) {
  return createStore<InternalStates & InternalActions>((...a) => ({
    ...createInternalApplicationsSlice(...a),
    ...createInternalSessionSlice(...a),
    ...createInternalSidebarSlice(...a),
    ...initStates,
  }));
}
