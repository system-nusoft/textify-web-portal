import { createSelector } from "reselect";

const changePasswordSelector = (state: TReduxState) =>
  state.features.changePassword;

export const getBaseUrl = createSelector(
  changePasswordSelector,
  (app) => app.baseUrl
);

export const getChangePasswordData = createSelector(
  changePasswordSelector,
  (app) => app.apiStatus.data
);

export const getChangePasswordState = createSelector(
  changePasswordSelector,
  (app) => app.changePassword
);

export const getChangePasswordLoading = createSelector(
  getChangePasswordState,
  (states) => states.isLoading
);
