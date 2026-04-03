import { Link } from "react-router"
import type { ServiceItem } from "../types/types"

const icons = ["🔧", "📱", "🔋", "🎤", "🖥️", "⚙️"]

interface ServiceCardProps {
  service: ServiceItem
  index?: number
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const icon = icons[index % icons.length]

  return (
    <article className="service-card" style={{ animationDelay: `${index * 0.07}s` }}>
      <div className="card-icon">{icon}</div>
      <h3>{service.name}</h3>
      <div className="card-price">
        {service.price.toLocaleString("ru-RU")}
        <span>₽</span>
      </div>
      <Link to={`/ra-saga-frontend/${service.id}/details`} className="card-link">
        Подробнее <span className="arrow">→</span>
      </Link>
    </article>
  )
}
