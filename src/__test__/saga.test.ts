import { describe, it, expect } from "vitest"
import { call, put, takeLatest, all } from "redux-saga/effects"
import rootSaga, {
  fetchServicesListSaga,
  fetchServiceDetailsSaga,
  watchServicesList,
  watchServiceDetails,
} from "../store/services/saga"
import {
  servicesListSucceeded,
  servicesListFailed,
  serviceDetailsSucceeded,
  serviceDetailsFailed,
} from "../store/services/actions"
import {
  SERVICES_LIST_REQUESTED,
  SERVICE_DETAILS_REQUESTED,
} from "../store/services/types"
import { fetchServicesList, fetchServiceDetails } from "../api/services"
import type { ServiceItem, ServiceDetails } from "../types/types"

describe("saga", () => {
  describe("fetchServicesListSaga", () => {
    it("генератор выдаёт правильные эффекты", () => {
      const mockData: ServiceItem[] = [{ id: 1, name: "Test", price: 500 }]
      const gen = fetchServicesListSaga()

      expect(gen.next().value).toEqual(call(fetchServicesList))
      expect(gen.next(mockData).value).toEqual(put(servicesListSucceeded(mockData)))
      expect(gen.next().done).toBe(true)
    })

    it("генератор при ошибке — put(servicesListFailed)", () => {
      const gen = fetchServicesListSaga()

      expect(gen.next().value).toEqual(call(fetchServicesList))

      const error = new Error("500 error")
      const result = gen.throw!(error)
      expect(result.value).toEqual(put(servicesListFailed("500 error")))
      expect(gen.next().done).toBe(true)
    })
  })

  describe("fetchServiceDetailsSaga", () => {
    it("успешный запрос — put(serviceDetailsSucceeded)", () => {
      const mockData: ServiceDetails = { id: 1, name: "Услуга 1", price: 1000, content: "Описание" }
      const action = { type: SERVICE_DETAILS_REQUESTED, payload: 1 } as const
      const gen = fetchServiceDetailsSaga(action)

      expect(gen.next().value).toEqual(call(fetchServiceDetails, 1))
      expect(gen.next(mockData).value).toEqual(put(serviceDetailsSucceeded(mockData)))
      expect(gen.next().done).toBe(true)
    })

    it("ошибка запроса — put(serviceDetailsFailed)", () => {
      const action = { type: SERVICE_DETAILS_REQUESTED, payload: 5 } as const
      const gen = fetchServiceDetailsSaga(action)

      expect(gen.next().value).toEqual(call(fetchServiceDetails, 5))

      const error = new Error("Not found")
      const result = gen.throw!(error)
      expect(result.value).toEqual(put(serviceDetailsFailed("Not found")))
      expect(gen.next().done).toBe(true)
    })
  })

  describe("watcher sagas", () => {
    it("watchServicesList использует takeLatest", () => {
      const gen = watchServicesList()
      expect(gen.next().value).toEqual(
        takeLatest(SERVICES_LIST_REQUESTED, fetchServicesListSaga)
      )
      expect(gen.next().done).toBe(true)
    })

    it("watchServiceDetails использует takeLatest", () => {
      const gen = watchServiceDetails()
      expect(gen.next().value).toEqual(
        takeLatest(SERVICE_DETAILS_REQUESTED, fetchServiceDetailsSaga)
      )
      expect(gen.next().done).toBe(true)
    })
  })

  describe("rootSaga", () => {
    it("запускает все watcher через all", () => {
      const gen = rootSaga()
      expect(gen.next().value).toEqual(
        all([watchServicesList(), watchServiceDetails()])
      )
      expect(gen.next().done).toBe(true)
    })
  })
})
