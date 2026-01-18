import { createSelector } from "reselect";

const currentDidSelector = (state: TReduxState) => state.features.currentDid;

export const getCurrentDidId = createSelector(
  currentDidSelector,
  (currentDid) => currentDid.id
);