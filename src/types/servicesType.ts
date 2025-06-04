export interface City {
  active: boolean
  endTimeS: string
  startTimeW: string
  city: string
  endTimeW: string
  startTimeS: string
  is_emergency: boolean
  emergencyEndTime: string
  emergencyStartTime: string
  neighborhoods: Neighborhood[]
  zones: Zone[]
}

export interface Neighborhood {
  name: string
  active: boolean
}

export interface Zone {
  name: string
  active: boolean
}

interface Service {
  active: boolean
  service: string
  description?: string
}

export interface Plataforma {
  plataforma: string
  cities: City[]
  services: Service[]
  feriados: Holiday[]
  servicos_bloqueados: string[]
}

export interface Holiday {
  nome: string
  data: string
}
