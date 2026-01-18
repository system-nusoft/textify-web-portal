import { createSelector } from "reselect";

const groupsMessageselector = (state: TReduxState) =>
  state.features.groupMessages;

export const getBaseUrl = createSelector(
  groupsMessageselector,
  (app) => app.baseUrl
);

export const getGroupMessageData = createSelector(
  groupsMessageselector,
  (app) => app.apiStatus.data
);

export const getGroupsMessageState = createSelector(
  groupsMessageselector,
  (app) => app.groupMessagesState
);

export const getPostGroupsMessageData = createSelector(
  groupsMessageselector,
  (app) => app.postApiStatus.data
);

export const getGroupsMessageLoading = createSelector(
  getGroupsMessageState,
  (states) => states?.isLoading
);

export const getPostGroupLoading = createSelector(
  groupsMessageselector,
  (app) => app.postGroupMessagesState.isLoading
);
