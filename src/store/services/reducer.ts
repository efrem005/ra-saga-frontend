import type { ServicesState, ServiceItem, ServiceDetails } from "../../types/types"
import type { UnknownAction } from "@reduxjs/toolkit"
import {
  SERVICES_LIST_FAILED,
  SERVICES_LIST_REQUESTED,
  SERVICES_LIST_SUCCEEDED,
  SERVICE_DETAILS_FAILED,
  SERVICE_DETAILS_REQUESTED,
  SERVICE_DETAILS_SUCCEEDED,
} from "./types"


const initialState: ServicesState = {
  list: { loading: false, error: null, data: null },
  details: { loading: false, error: null, data: null },
}

export default function servicesReducer(
  state: ServicesState = initialState,
  action: UnknownAction
): ServicesState {
  const hasPayload = <T>(
    a: UnknownAction
  ): a is UnknownAction & { payload: T } => "payload" in a

  switch (action.type) {
    case SERVICES_LIST_REQUESTED:
      return { ...state, list: { loading: true, error: null, data: null } }
    case SERVICES_LIST_SUCCEEDED:
      return { ...state, list: { loading: false, error: null, data: hasPayload<ServiceItem[]>(action) ? action.payload : null } }
    case SERVICES_LIST_FAILED:
      return { ...state, list: { loading: false, error: hasPayload<string>(action) ? action.payload : null, data: null } }

    case SERVICE_DETAILS_REQUESTED:
      return { ...state, details: { loading: true, error: null, data: null } }
    case SERVICE_DETAILS_SUCCEEDED:
      return { ...state, details: { loading: false, error: null, data: hasPayload<ServiceDetails>(action) ? action.payload : null } }
    case SERVICE_DETAILS_FAILED:
      return { ...state, details: { loading: false, error: hasPayload<string>(action) ? action.payload : null, data: null } }

    default:
      return state
  }
}
