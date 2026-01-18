import { createSelector } from "reselect";

const deleteSelector = (state: TReduxState) =>
  state.features.conversationContactDelete;

export const getBaseUrl = createSelector(deleteSelector, (app) => app.baseUrl);

export const getDeleteData = createSelector(
  deleteSelector,
  (app) => app.apiStatus.data
);

export const getDeleteState = createSelector(
  deleteSelector,
  (app) => app.deleteState
);

export const getDeleteContactLoading = createSelector(
  getDeleteState,
  (states) => states?.isLoading
);

export const getDeleteConversationLoading = createSelector(
  getDeleteState,
  (states) => states?.isLoading
);

export const getDeleteGroupLoading = createSelector(
  getDeleteState,
  (states) => states?.isLoading
);
