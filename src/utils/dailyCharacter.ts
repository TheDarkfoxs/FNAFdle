import type { Character } from '../types/character'
import { characters } from '../data/characters.with-images'

/**
 * Gets the daily character deterministically based on the current date (local timezone).
 */
export function getDailyCharacter(): { character: Character; dayNumber: number } {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() // 0-11
  const date = now.getDate() // 1-31

  // Create a unique stable seed for each day
  // E.g. June 13, 2026 -> 20260513 (using 0-padded month)
  const seedString = `${year}${String(month + 1).padStart(2, '0')}${String(date).padStart(2, '0')}`
  const seed = parseInt(seedString, 10)

  // Standard Linear Congruential Generator (LCG) to shuffle indices deterministically
  const a = 1664525
  const c = 1013904223
  const m = Math.pow(2, 32)
  const hash = (a * seed + c) % m

  const index = hash % characters.length

  // Calculate dayNumber as days since a relative epoch (e.g. Jan 1, 2026)
  const epoch = new Date('2026-01-01T00:00:00')
  const currentDateOnly = new Date(year, month, date)
  const diffTime = Math.abs(currentDateOnly.getTime() - epoch.getTime())
  const dayNumber = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1

  return {
    character: characters[index],
    dayNumber,
  }
}

/**
 * Gets a random character from the dataset, optionally excluding one.
 */
export function getRandomCharacter(excludeId?: string): Character {
  const filtered = excludeId
    ? characters.filter((c) => c.id !== excludeId)
    : characters
  
  const index = Math.floor(Math.random() * filtered.length)
  return filtered[index]
}
