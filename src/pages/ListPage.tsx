import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import ErrorView from "../components/ErrorView"
import ServiceCard from "../components/ServiceCard"
import Spinner from "../components/Spinner"
import type { AppDispatch, RootState } from "../store/index"
import { servicesListRequested } from "../store/services/actions"
import type { ServiceItem } from "../types/types"

export default function ListPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { loading, error, data } = useSelector(
    (state: RootState) => state.services.list
  )

  useEffect(() => {
    dispatch(servicesListRequested())
  }, [dispatch])

  if (loading) return <Spinner />
  if (error)
    return (
      <ErrorView
        message={error}
        onRetry={() => dispatch(servicesListRequested())}
      />
    )

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Услуги</h1>
        <p className="subtitle">Выберите нужную услугу для просмотра деталей</p>
        <span className="accent-line" />
      </header>
      <div className="services-grid">
        {data &&
          data.map((service: ServiceItem, i: number) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
      </div>
    </div>
  )
}
