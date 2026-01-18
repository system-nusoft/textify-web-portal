import { createSelector } from "reselect";

const currentGroupSelector = (state: TReduxState) =>
  state.features.selectedGroup;

export const getCurrentGroup = createSelector(
  currentGroupSelector,
  (group) => group.currentGroup
);
