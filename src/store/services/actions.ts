import type { ServiceDetails, ServiceItem } from "../../types/types"
import {
  SERVICES_LIST_FAILED,
  SERVICES_LIST_REQUESTED,
  SERVICES_LIST_SUCCEEDED,
  SERVICE_DETAILS_FAILED,
  SERVICE_DETAILS_REQUESTED,
  SERVICE_DETAILS_SUCCEEDED,
} from "./types"


export interface ServicesListRequestedAction {
  type: typeof SERVICES_LIST_REQUESTED
  [key: string]: unknown
}

interface ServicesListSucceededAction {
  type: typeof SERVICES_LIST_SUCCEEDED
  payload: ServiceItem[]
  [key: string]: unknown
}

interface ServicesListFailedAction {
  type: typeof SERVICES_LIST_FAILED
  payload: string
  [key: string]: unknown
}

export interface ServiceDetailsRequestedAction {
  type: typeof SERVICE_DETAILS_REQUESTED
  payload: number
  [key: string]: unknown
}

interface ServiceDetailsSucceededAction {
  type: typeof SERVICE_DETAILS_SUCCEEDED
  payload: ServiceDetails
  [key: string]: unknown
}

interface ServiceDetailsFailedAction {
  type: typeof SERVICE_DETAILS_FAILED
  payload: string
  [key: string]: unknown
}

export type ServicesAction =
  | ServicesListRequestedAction
  | ServicesListSucceededAction
  | ServicesListFailedAction
  | ServiceDetailsRequestedAction
  | ServiceDetailsSucceededAction
  | ServiceDetailsFailedAction

export const servicesListRequested = (): ServicesListRequestedAction => ({
  type: SERVICES_LIST_REQUESTED,
})

export const servicesListSucceeded = (
  data: ServiceItem[]
): ServicesListSucceededAction => ({
  type: SERVICES_LIST_SUCCEEDED,
  payload: data,
})

export const servicesListFailed = (
  error: string
): ServicesListFailedAction => ({
  type: SERVICES_LIST_FAILED,
  payload: error,
})

export const serviceDetailsRequested = (
  id: number
): ServiceDetailsRequestedAction => ({
  type: SERVICE_DETAILS_REQUESTED,
  payload: id,
})

export const serviceDetailsSucceeded = (
  data: ServiceDetails
): ServiceDetailsSucceededAction => ({
  type: SERVICE_DETAILS_SUCCEEDED,
  payload: data,
})

export const serviceDetailsFailed = (
  error: string
): ServiceDetailsFailedAction => ({
  type: SERVICE_DETAILS_FAILED,
  payload: error,
})
