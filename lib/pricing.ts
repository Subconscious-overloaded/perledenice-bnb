export type RoomRate = {
  min: number
  max: number
}

const ROOM_RATES: Record<string, RoomRate> = {
  'standard-1': { min: 120, max: 180 },
  'deluxe-1': { min: 180, max: 250 },
  'apartment-1': { min: 350, max: 500 },
}

export type NightlyRate = {
  price: number
  /** Translation key for the demand label (see lib/i18n.tsx). */
  demand: 'demand.value' | 'demand.shoulder' | 'demand.peak' | 'demand.highPeak'
  color: string
  background: string
  factor: number
}

export function getRoomRate(roomId: string): RoomRate {
  return ROOM_RATES[roomId] ?? { min: 120, max: 180 }
}

/**
 * Illustrative seasonal rates. May–September is the Riviera peak season;
 * July and August are priced at the top of each room's requested range.
 */
export function getNightlyRate(roomId: string, date: string): NightlyRate {
  const { min, max } = getRoomRate(roomId)
  const month = Number(date.slice(5, 7))
  const factors: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0.25,
    4: 0.4,
    5: 0.65,
    6: 0.78,
    7: 0.95,
    8: 1,
    9: 0.7,
    10: 0.4,
    11: 0.15,
    12: 0,
  }
  const factor = factors[month] ?? 0
  const price = Math.round((min + (max - min) * factor) / 5) * 5
  let demand: NightlyRate['demand'] = 'demand.value'
  let color = '#16803c'
  let background = '#eaf7ed'

  if (factor >= 0.9) {
    demand = 'demand.highPeak'
    color = '#c62828'
    background = '#fff0ed'
  } else if (factor >= 0.65) {
    demand = 'demand.peak'
    color = '#e56b18'
    background = '#fff4e8'
  } else if (factor >= 0.35) {
    demand = 'demand.shoulder'
    color = '#b77908'
    background = '#fff8df'
  }

  return { price: Math.min(max, Math.max(min, price)), demand, color, background, factor }
}

/** Returns a translation key for the season label (see lib/i18n.tsx). */
export function getSeasonLabel(date: string): string {
  const month = Number(date.slice(5, 7))
  if (month >= 7 && month <= 8) return 'season.summerPeak'
  if (month >= 5 && month <= 9) return 'season.rivieraPeak'
  if (month >= 3 && month <= 4 || month === 10) return 'season.shoulder'
  return 'season.quiet'
}
