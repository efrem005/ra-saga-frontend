import type { ServiceItem, ServiceDetails } from "../types/types"

const BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function fetchServicesList(): Promise<ServiceItem[]> {
  const res = await fetch(`${BASE_URL}/api/services`)
  if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
  return res.json()
}

export async function fetchServiceDetails(id: number): Promise<ServiceDetails> {
  const res = await fetch(`${BASE_URL}/api/services/${id}`)
  if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
  return res.json()
}
