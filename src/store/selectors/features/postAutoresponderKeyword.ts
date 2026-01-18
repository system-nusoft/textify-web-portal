import { createSelector } from "reselect";

const autoresponderKeywordSelector = (state: TReduxState) => state.features.postAutoresponderKeyword;

export const getBaseUrl = createSelector(autoresponderKeywordSelector, (app) => app.baseUrl);

export const getPostAutoresponderKeywordData = createSelector(
  autoresponderKeywordSelector,
  (app) => app.apiStatus.data
);

export const getPostAutoresponderKeywordState = createSelector(
  autoresponderKeywordSelector,
  (app) => app.autoresponderKeyword
);

export const getPostAutoresponderKeywordLoading = createSelector(
  getPostAutoresponderKeywordState,
  (states) => states?.isLoading
);

export const getPutAutoresponderKeywordLoading = createSelector(
  getPostAutoresponderKeywordState,
  (states) => states?.isLoading
);

export const getDeleteAutoresponderKeywordLoading = createSelector(
  getPostAutoresponderKeywordState,
  (states) => states?.isLoading
);
