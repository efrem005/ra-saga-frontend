import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useParams } from "react-router"
import ErrorView from "../components/ErrorView"
import Spinner from "../components/Spinner"
import type { AppDispatch, RootState } from "../store/index"
import { serviceDetailsRequested } from "../store/services/actions"

export default function DetailsPage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useDispatch<AppDispatch>()
  const { loading, error, data } = useSelector(
    (state: RootState) => state.services.details
  )

  useEffect(() => {
    dispatch(serviceDetailsRequested(Number(id)))
  }, [dispatch, id])

  if (loading) return <Spinner />
  if (error)
    return (
      <ErrorView
        message={error}
        onRetry={() => dispatch(serviceDetailsRequested(Number(id)))}
      />
    )

  return (
    <div className="page-container">
      <article className="details-card">
        <div className="details-icon">🔧</div>
        <h1>{data?.name}</h1>
        <div className="details-price-block">
          <span className="price-label">Стоимость</span>
          <span className="price-value">{data?.price.toLocaleString("ru-RU")} ₽</span>
        </div>
        <div className="details-content">{data?.content}</div>
        <Link to="/ra-saga-frontend/" className="back-link">
          ← Назад к списку
        </Link>
      </article>
    </div>
  )
}
