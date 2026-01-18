import { createSelector } from "reselect";

const ForgetPasswordSelector = (state: TReduxState) => state.features.login;

export const getBaseUrl = createSelector(
  ForgetPasswordSelector,
  (app) => app.baseUrl
);

export const getForgetPasswordData = createSelector(
  ForgetPasswordSelector,
  (app) => app.apiStatusForgetPassword.data
);

export const getForgetPasswordState = createSelector(
  ForgetPasswordSelector,
  (app) => app.login
);

export const getForgetPasswordLoading = createSelector(
  getForgetPasswordState,
  (states) => states?.isLoading
);
