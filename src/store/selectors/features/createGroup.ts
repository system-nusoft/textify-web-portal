import { createSelector } from "reselect";

const createGroupselector = (state: TReduxState) => state.features.createGroup;

export const getBaseUrl = createSelector(
  createGroupselector,
  (app) => app.baseUrl
);

export const getCreateGroupsData = createSelector(
  createGroupselector,
  (app) => app.apiStatus.data
);

export const getCreateGroupsState = createSelector(
  createGroupselector,
  (app) => app.createGroupsState
);

export const getCreateGroupsLoading = createSelector(
  getCreateGroupsState,
  (states) => states?.isLoading
);
