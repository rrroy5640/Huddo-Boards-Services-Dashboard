export interface Service {
  name: string
  version: string
}

const API_URL = "https://boards.api.huddo.com/v"

export async function fetchServices(): Promise<Service[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`Failed to fetch services: ${response.statusText}`)
  }

  const data: Service[] = await response.json()
  return data
}

