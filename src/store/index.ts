import { configureStore } from "@reduxjs/toolkit"
import createSagaMiddleware from "redux-saga"
import type { ServicesState } from '../types/types'
import servicesReducer from "./services/reducer"
import rootSaga from "./services/saga"

const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
  reducer: {
    services: servicesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
