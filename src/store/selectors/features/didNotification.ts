import { createSelector } from "reselect";

const didNotificationSelector = (state: TReduxState) =>
  state.features.didNotification;

export const getBaseUrl = createSelector(
  didNotificationSelector,
  (app) => app.baseUrl
);

export const getDidNotificationData = createSelector(
  didNotificationSelector,
  (app) => app.apiStatus.data
);

export const getDidNotificationState = createSelector(
  didNotificationSelector,
  (app) => app.didNotificationState
);

export const getDidNotificationLoading = createSelector(
  getDidNotificationState,
  (states) => states?.isLoading
);
