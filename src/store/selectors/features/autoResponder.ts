import { createSelector } from "reselect";

const autoResponderSelector = (state: TReduxState) =>
  state.features.autoResponder;

export const getBaseUrl = createSelector(
  autoResponderSelector,
  (app) => app.baseUrl
);

export const getAutoResponderData = createSelector(
  autoResponderSelector,
  (app) => app.apiStatus.data
);

export const getAutoResponderState = createSelector(
  autoResponderSelector,
  (app) => app.autoresponderState
);

export const getPutAutoResponderData = createSelector(
  autoResponderSelector,
  (app) => app.postApiStatus.data
);

export const getAutoResponderLoading = createSelector(
  getAutoResponderState,
  (states) => states?.isLoading
);
