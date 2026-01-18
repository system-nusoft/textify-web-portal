import { createSelector } from "reselect";

const groupsContactelector = (state: TReduxState) =>
  state.features.groupContacts;

export const getBaseUrl = createSelector(
  groupsContactelector,
  (app) => app.baseUrl
);

export const getGroupsContactData = createSelector(
  groupsContactelector,
  (app) => app.apiStatus.data
);

export const getGroupsContactState = createSelector(
  groupsContactelector,
  (app) => app.groupsContactState
);

export const getGroupsContactLoading = createSelector(
  getGroupsContactState,
  (states) => states?.isLoading
);
