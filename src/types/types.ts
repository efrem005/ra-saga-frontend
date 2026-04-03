export interface ServiceItem {
  id: number
  name: string
  price: number
}

export interface ServiceDetails extends ServiceItem {
  content: string
}

export interface RequestState<T> {
  loading: boolean
  error: string | null
  data: T | null
}

export interface ServicesState {
  list: RequestState<ServiceItem[]>
  details: RequestState<ServiceDetails>
}
