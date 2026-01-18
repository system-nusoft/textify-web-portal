import { createSelector } from "reselect";

const deleteGroupContactselector = (state: TReduxState) =>
  state.features.deleteGroupContact;

export const getBaseUrl = createSelector(
  deleteGroupContactselector,
  (app) => app.baseUrl
);

export const getDeleteGroupContactData = createSelector(
  deleteGroupContactselector,
  (app) => app.apiStatus.data
);

export const getDeleteGroupContactState = createSelector(
  deleteGroupContactselector,
  (app) => app.DeleteGroupContactState
);

export const getDeleteGroupContactLoading = createSelector(
  getDeleteGroupContactState,
  (states) => states?.isLoading
);
