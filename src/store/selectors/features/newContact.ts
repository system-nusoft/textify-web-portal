import { createSelector } from "reselect";

const newContactSelector = (state: TReduxState) => state.features.newContact;

export const getBaseUrl = createSelector(
  newContactSelector,
  (app) => app.baseUrl
);

export const getNewContactData = createSelector(
  newContactSelector,
  (app) => app.apiStatus.data
);

export const getNewContactState = createSelector(
  newContactSelector,
  (app) => app.newContactState
);

export const getNewContactLoading = createSelector(
  getNewContactState,
  (states) => states?.isLoading
);
