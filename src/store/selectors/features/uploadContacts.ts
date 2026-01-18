import { createSelector } from "reselect";

const uploadContactSelector = (state: TReduxState) =>
  state.features.uploadContacts;

export const getBaseUrl = createSelector(
  uploadContactSelector,
  (app) => app.baseUrl
);

export const getUploadContactData = createSelector(
  uploadContactSelector,
  (app) => app.apiStatus.data
);

export const getUploadContactState = createSelector(
  uploadContactSelector,
  (app) => app.uploadContactsState
);

export const getUploadContactLoading = createSelector(
  getUploadContactState,
  (states) => states?.isLoading
);
