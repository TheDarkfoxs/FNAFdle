export type Character = {
  id: string
  name: string
  firstGame: string
  releaseYear: number
  species: string
  type: string
  mainColor: string
  group: string
  role: string
  isAnimatronic: boolean
  wikiTitle?: string
  image?: string
  imageSource?: string
  imagePageUrl?: string
}

export type MatchStatus = 'correct' | 'partial' | 'incorrect'

export type GuessResult = {
  character: Character
  attributes: {
    name: MatchStatus // Always correct if the row is shown, but included for complete mapping
    firstGame: MatchStatus
    releaseYear: MatchStatus
    species: MatchStatus
    type: MatchStatus
    mainColor: MatchStatus
    group: MatchStatus
    role: MatchStatus
    isAnimatronic: MatchStatus
  }
}
