import type { Character, GuessResult, MatchStatus } from '../types/character'

/**
 * Compares a guessed character with the secret target character and returns the match status for each attribute.
 */
export function compareCharacters(guess: Character, secret: Character): GuessResult {
  return {
    character: guess,
    attributes: {
      name: guess.id === secret.id ? 'correct' : 'incorrect',
      firstGame: compareFirstGame(guess.firstGame, secret.firstGame),
      releaseYear: compareReleaseYear(guess.releaseYear, secret.releaseYear),
      species: compareSpecies(guess, secret),
      type: compareType(guess.type, secret.type),
      mainColor: compareMainColor(guess.mainColor, secret.mainColor),
      group: compareGroup(guess.group, secret.group),
      role: compareRole(guess.role, secret.role),
      isAnimatronic: guess.isAnimatronic === secret.isAnimatronic ? 'correct' : 'incorrect',
    },
  }
}

function compareFirstGame(guessGame: string, secretGame: string): MatchStatus {
  if (guessGame === secretGame) return 'correct'

  // Partial match if they share a specific sub-title (e.g., "Sister Location", "Security Breach", "Help Wanted")
  const subTitles = ['Sister Location', 'Security Breach', 'Help Wanted', 'Special Delivery']
  for (const subtitle of subTitles) {
    if (guessGame.includes(subtitle) && secretGame.includes(subtitle)) {
      return 'partial'
    }
  }

  // Also partial if both are from the main numbered series (FNAF 1, 2, 3, 4)
  const isNumberedFnaf = (game: string) => {
    // Check if it ends with a number or is the very first one
    return game === "Five Nights at Freddy's" ||
           game.includes("2") ||
           game.includes("3") ||
           game.includes("4")
  }

  if (isNumberedFnaf(guessGame) && isNumberedFnaf(secretGame)) {
    // They are both classic numbered FNAF games
    return 'partial'
  }

  return 'incorrect'
}

function compareReleaseYear(guessYear: number, secretYear: number): MatchStatus {
  if (guessYear === secretYear) return 'correct'
  if (Math.abs(guessYear - secretYear) <= 2) return 'partial'
  return 'incorrect'
}

function compareSpecies(guess: Character, secret: Character): MatchStatus {
  if (guess.species === secret.species) return 'correct'
  // Both are animatronics but different species
  if (guess.isAnimatronic && secret.isAnimatronic) return 'partial'
  return 'incorrect'
}

function compareType(guessType: string, secretType: string): MatchStatus {
  if (guessType === secretType) return 'correct'
  if (guessType.includes('Animatronic') && secretType.includes('Animatronic')) {
    return 'partial'
  }
  return 'incorrect'
}

function compareMainColor(guessColor: string, secretColor: string): MatchStatus {
  if (guessColor === secretColor) return 'correct'

  // Normalize and split multi-colors (e.g. "White/Pink" or "Blue/Red")
  const splitColors = (colorStr: string) => 
    colorStr.toLowerCase().split(/[\/,]/).map(c => c.trim())

  const guessColors = splitColors(guessColor)
  const secretColors = splitColors(secretColor)

  // Check if they share any color component
  const hasSharedColor = guessColors.some(color => secretColors.includes(color))
  if (hasSharedColor) return 'partial'

  return 'incorrect'
}

function compareGroup(guessGroup: string, secretGroup: string): MatchStatus {
  if (guessGroup === secretGroup) return 'correct'

  // Check for word overlap (e.g. "Afton Family" and "Afton Followers" share "Afton")
  const guessWords = guessGroup.toLowerCase().split(/\s+/)
  const secretWords = secretGroup.toLowerCase().split(/\s+/)

  const hasWordOverlap = guessWords.some(word => 
    word.length >= 3 && secretWords.includes(word)
  )

  if (hasWordOverlap) return 'partial'
  return 'incorrect'
}

function compareRole(guessRole: string, secretRole: string): MatchStatus {
  if (guessRole === secretRole) return 'correct'

  // Normalize roles to check for common themes
  const gRole = guessRole.toLowerCase()
  const sRole = secretRole.toLowerCase()

  // If both contain "antagonist" (e.g., "Main antagonist" and "Antagonist")
  if (gRole.includes('antagonist') && sRole.includes('antagonist')) {
    return 'partial'
  }

  // If both contain "protagonist" or "ally"
  if (
    (gRole.includes('protagonist') || gRole.includes('ally')) &&
    (sRole.includes('protagonist') || sRole.includes('ally'))
  ) {
    return 'partial'
  }

  return 'incorrect'
}
