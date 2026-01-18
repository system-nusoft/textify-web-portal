import { createSelector } from "reselect";

const scheduleMessageSelector = (state: TReduxState) => state.features.postScheduleMessage;

export const getBaseUrl = createSelector(scheduleMessageSelector, (app) => app.baseUrl);

export const getPostScheduleMessageData = createSelector(
  scheduleMessageSelector,
  (app) => app.apiStatus.data
);

export const getPostScheduleMessageState = createSelector(
  scheduleMessageSelector,
  (app) => app.scheduleMessage
);

export const getPostScheduleMessageLoading = createSelector(
  getPostScheduleMessageState,
  (states) => states?.isLoading
);

export const getPutScheduleMessageLoading = createSelector(
  getPostScheduleMessageState,
  (states) => states?.isLoading
);

export const getDeleteScheduleMessageLoading = createSelector(
  getPostScheduleMessageState,
  (states) => states?.isLoading
);
