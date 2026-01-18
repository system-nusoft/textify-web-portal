import { createSelector } from "reselect";

const multipleMessageSelector = (state: TReduxState) => state.features.postMultipleMessage;

export const getBaseUrl = createSelector(multipleMessageSelector, (app) => app.baseUrl);

export const getPostMultipleMessageData = createSelector(
  multipleMessageSelector,
  (app) => app.apiStatus.data
);

export const getPostMultipleMessageState = createSelector(
  multipleMessageSelector,
  (app) => app.multipleMessage
);

export const getPostMultipleMessageLoading = createSelector(
  getPostMultipleMessageState,
  (states) => states?.isLoading
);

export const getPutMultipleMessageLoading = createSelector(
  getPostMultipleMessageState,
  (states) => states?.isLoading
);

export const getDeleteMultipleMessageLoading = createSelector(
  getPostMultipleMessageState,
  (states) => states?.isLoading
);
