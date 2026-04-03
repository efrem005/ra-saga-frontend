import { call, put, takeLatest, all } from "redux-saga/effects"
import type { ServiceDetailsRequestedAction } from "./actions"
import {
  SERVICES_LIST_REQUESTED,
  SERVICE_DETAILS_REQUESTED,
} from "./types"
import {
  servicesListSucceeded,
  servicesListFailed,
  serviceDetailsSucceeded,
  serviceDetailsFailed,
} from "./actions"
import { fetchServicesList, fetchServiceDetails } from "../../api/services"
import type { ServiceItem, ServiceDetails } from "../../types/types"

export function* fetchServicesListSaga() {
  try {
    const data: ServiceItem[] = yield call(fetchServicesList)
    yield put(servicesListSucceeded(data))
  } catch (e) {
    const error = e instanceof Error ? e.message : "Unknown error"
    yield put(servicesListFailed(error))
  }
}

export function* fetchServiceDetailsSaga(
  action: ServiceDetailsRequestedAction
) {
  const id = action.payload
  try {
    const data: ServiceDetails = yield call(fetchServiceDetails, id)
    yield put(serviceDetailsSucceeded(data))
  } catch (e) {
    const error = e instanceof Error ? e.message : "Unknown error"
    yield put(serviceDetailsFailed(error))
  }
}

export function* watchServicesList() {
  yield takeLatest(SERVICES_LIST_REQUESTED, fetchServicesListSaga)
}

export function* watchServiceDetails() {
  yield takeLatest(SERVICE_DETAILS_REQUESTED, fetchServiceDetailsSaga)
}

export default function* rootSaga() {
  yield all([watchServicesList(), watchServiceDetails()])
}
