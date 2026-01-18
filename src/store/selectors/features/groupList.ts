import { createSelector } from "reselect";

const groupselector = (state: TReduxState) => state.features.groups;

export const getBaseUrl = createSelector(groupselector, (app) => app.baseUrl);

export const getGroupsData = createSelector(
  groupselector,
  (app) => app.apiStatus.data
);

export const getDownloadGroupsData = createSelector(
  groupselector,
  (app) => app.downloadApiStatus.data
);

export const getGroupsState = createSelector(
  groupselector,
  (app) => app.groupsState
);

export const getGroupsLoading = createSelector(
  getGroupsState,
  (states) => states?.isLoading
);
