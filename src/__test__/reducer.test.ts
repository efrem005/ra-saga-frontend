import { describe, it, expect } from "vitest"
import reducer from "../store/services/reducer"
import {
  servicesListRequested,
  servicesListSucceeded,
  servicesListFailed,
  serviceDetailsRequested,
  serviceDetailsSucceeded,
  serviceDetailsFailed,
} from "../store/services/actions"
import type { UnknownAction } from "@reduxjs/toolkit"
import type { ServicesState } from "../types/types"

const initialState: ServicesState = {
  list: { loading: false, error: null, data: null },
  details: { loading: false, error: null, data: null },
}

describe("servicesReducer", () => {
  it("возвращает начальное состояние для unknown action", () => {
    const unknownAction: UnknownAction = { type: "UNKNOWN" }
    expect(reducer(undefined, unknownAction)).toEqual(initialState)
  })

  describe("список услуг (list)", () => {
    it("REQUESTED — loading: true, error: null, data: null", () => {
      const state = reducer(initialState, servicesListRequested())
      expect(state.list).toEqual({ loading: true, error: null, data: null })
      expect(state.details).toEqual(initialState.details)
    })

    it("SUCCEEDED — loading: false, data: payload", () => {
      const payload = [
        { id: 1, name: "Услуга 1", price: 1000 },
        { id: 2, name: "Услуга 2", price: 2000 },
      ]
      const state = reducer(initialState, servicesListSucceeded(payload))
      expect(state.list).toEqual({ loading: false, error: null, data: payload })
    })

    it("FAILED — loading: false, error: payload, data: null", () => {
      const state = reducer(initialState, servicesListFailed("Network error"))
      expect(state.list).toEqual({ loading: false, error: "Network error", data: null })
    })

    it("SUCCEEDED очищает error и loading", () => {
      const failedState: ServicesState = {
        ...initialState,
        list: { loading: false, error: "Some error", data: null },
      }
      const payload = [{ id: 1, name: "Test", price: 500 }]
      const state = reducer(failedState, servicesListSucceeded(payload))
      expect(state.list.loading).toBe(false)
      expect(state.list.error).toBeNull()
      expect(state.list.data).toEqual(payload)
    })

    it("REQUESTED сбрасывает предыдущие данные", () => {
      const loadedState: ServicesState = {
        ...initialState,
        list: { loading: false, error: null, data: [{ id: 1, name: "Old", price: 100 }] },
      }
      const state = reducer(loadedState, servicesListRequested())
      expect(state.list.data).toBeNull()
      expect(state.list.loading).toBe(true)
    })
  })

  describe("детали услуги (details)", () => {
    it("REQUESTED — loading: true, error: null, data: null", () => {
      const state = reducer(initialState, serviceDetailsRequested(1))
      expect(state.details).toEqual({ loading: true, error: null, data: null })
      expect(state.list).toEqual(initialState.list)
    })

    it("SUCCEEDED — loading: false, data: payload", () => {
      const payload = { id: 1, name: "Услуга 1", price: 1000, content: "Описание" }
      const state = reducer(initialState, serviceDetailsSucceeded(payload))
      expect(state.details).toEqual({ loading: false, error: null, data: payload })
    })

    it("FAILED — loading: false, error: payload, data: null", () => {
      const state = reducer(initialState, serviceDetailsFailed("Not found"))
      expect(state.details).toEqual({ loading: false, error: "Not found", data: null })
    })

    it("SUCCEEDED очищает error и loading", () => {
      const failedState: ServicesState = {
        ...initialState,
        details: { loading: false, error: "Some error", data: null },
      }
      const payload = { id: 2, name: "Test", price: 500, content: "Desc" }
      const state = reducer(failedState, serviceDetailsSucceeded(payload))
      expect(state.details.loading).toBe(false)
      expect(state.details.error).toBeNull()
      expect(state.details.data).toEqual(payload)
    })
  })

  describe("изоляция list и details", () => {
    it("Изменение list не затрагивает details", () => {
      const state: ServicesState = {
        ...initialState,
        details: { loading: false, error: null, data: { id: 5, name: "Details", price: 300, content: "X" } },
      }
      const newState = reducer(state, servicesListRequested())
      expect(newState.details).toEqual(state.details)
    })

    it("Изменение details не затрагивает list", () => {
      const state: ServicesState = {
        ...initialState,
        list: { loading: false, error: null, data: [{ id: 1, name: "List", price: 100 }] },
      }
      const newState = reducer(state, serviceDetailsRequested(1))
      expect(newState.list).toEqual(state.list)
    })
  })
})
