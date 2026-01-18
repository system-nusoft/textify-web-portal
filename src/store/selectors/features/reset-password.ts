import { createSelector } from "reselect";

const resetPasswordSelector = (state: TReduxState) =>
  state.features.resetPassword;

export const getBaseUrl = createSelector(
  resetPasswordSelector,
  (app) => app.baseUrl
);

export const getResetPasswordData = createSelector(
  resetPasswordSelector,
  (app) => app.apiStatus.data
);

export const getResetPasswordState = createSelector(
  resetPasswordSelector,
  (app) => app.resetPassword
);

export const getResetPasswordLoading = createSelector(
  getResetPasswordState,
  (states) => states.isLoading
);
