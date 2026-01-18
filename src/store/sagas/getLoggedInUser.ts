import { AxiosResponse } from "axios";
import { call, put, select, takeLatest } from "redux-saga/effects";
import { AppService } from "src/services/app";
import { getBaseUrl } from "../selectors/features/app";
import {
  getLoggedInUserFailure,
  getLoggedInUserSuccess,
} from "../slices/features/LoggedInUser";
import { RequestTypes } from "../types";

const appservice = new AppService();

function* fetchLoggedInUserSaga(action: any) {
  const { payload } = action;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appservice.userDetails,
      baseUrl
    );

    yield put(getLoggedInUserSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (error: any) {
    const { statusCode, statusText } = error;

    const message = error?.data?.errors?.message;

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getLoggedInUserFailure({ statusCode, statusText }));
  }
}

export function* watchfetchLoggedInUser() {
  yield takeLatest(
    RequestTypes.GET_LOGGEDIN_USER_REQUEST,
    fetchLoggedInUserSaga
  );
}
