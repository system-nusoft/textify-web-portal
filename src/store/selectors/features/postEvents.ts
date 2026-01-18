import { createSelector } from "reselect";

const eventsSelector = (state: TReduxState) => state.features.postEvent;

export const getBaseUrl = createSelector(eventsSelector, (app) => app.baseUrl);

export const getPostEventsData = createSelector(
  eventsSelector,
  (app) => app.apiStatus.data
);

export const getPostEventsState = createSelector(
  eventsSelector,
  (app) => app.event
);

export const getPostEventLoading = createSelector(
  getPostEventsState,
  (states) => states?.isLoading
);

export const getPutEventLoading = createSelector(
  getPostEventsState,
  (states) => states?.isLoading
);

export const getDeleteEventLoading = createSelector(
  getPostEventsState,
  (states) => states?.isLoading
);
