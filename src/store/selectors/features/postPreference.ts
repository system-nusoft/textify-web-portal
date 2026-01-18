import { createSelector } from "reselect";

const preferenceSelector = (state: TReduxState) => state.features.postPreference;

export const getBaseUrl = createSelector(preferenceSelector, (app) => app.baseUrl);

export const getPostPreferenceData = createSelector(
  preferenceSelector,
  (app) => app.apiStatus.data
);

export const getPostPreferenceState = createSelector(
  preferenceSelector,
  (app) => app.preference
);

export const getPostPreferenceLoading = createSelector(
  getPostPreferenceState,
  (states) => states?.isLoading
);
