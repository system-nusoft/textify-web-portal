import { AxiosResponse } from "axios";
import { call, put, select, takeLatest } from "redux-saga/effects";
import { AppService } from "src/services/app";
import { getBaseUrl } from "../selectors/features/app";
import {
  fetchTemplateFailure,
  fetchTemplateSuccess,
} from "../slices/features/template";
import { RequestTypes } from "../types";

const appservice = new AppService();

function* fetchTemplateSaga(action: any) {
  const { payload } = action;
  const { id, meta } = payload;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appservice.fetchTemplate,
      baseUrl,
      id,
      meta
    );

    yield put(
      fetchTemplateSuccess({
        ...response,
        items: [],
      })
    );

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (error: any) {
    const { statusCode, statusText } = error;

    const message = error?.data?.errors?.message;

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchTemplateFailure({ statusCode, statusText }));
  }
}

export function* watchFetchTemplate() {
  yield takeLatest(RequestTypes.GET_TEMPLATE_REQUEST, fetchTemplateSaga);
}
