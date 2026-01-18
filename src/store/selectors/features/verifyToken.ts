import { createSelector } from "reselect";

const verifyTokenSelector = (state: TReduxState) => state.features.verifyToken;

export const getBaseUrl = createSelector(
  verifyTokenSelector,
  (app) => app.baseUrl
);

export const getVerifyTokenData = createSelector(
  verifyTokenSelector,
  (app) => app.apiStatus.data
);

export const getVerifyTokenState = createSelector(
  verifyTokenSelector,
  (app) => app.verifyToken
);

export const getVerifyTokenLoading = createSelector(
  getVerifyTokenState,
  (states) => states.isLoading
);
