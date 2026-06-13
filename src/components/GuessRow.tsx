import React from 'react'
import type { GuessResult, Character } from '../types/character'
import { AttributeCell } from './AttributeCell'

interface GuessRowProps {
  guessResult: GuessResult
  secretCharacter: Character
}

export const GuessRow: React.FC<GuessRowProps> = ({ guessResult, secretCharacter }) => {
  const { character, attributes } = guessResult

  // Determine comparison details for release year (higher/lower arrow indicators)
  const getYearComparisonDetail = () => {
    if (character.releaseYear > secretCharacter.releaseYear) {
      return 'higher' as const // guessed year is higher, so secret is lower (show down arrow)
    }
    if (character.releaseYear < secretCharacter.releaseYear) {
      return 'lower' as const // guessed year is lower, so secret is higher (show up arrow)
    }
    return null
  }

  // Define each cell's details for easy rendering in order
  const cells = [
    {
      label: 'Character',
      value: character.name,
      status: attributes.name,
    },
    {
      label: 'First Game',
      value: character.firstGame,
      status: attributes.firstGame,
    },
    {
      label: 'Year',
      value: character.releaseYear,
      status: attributes.releaseYear,
      comparisonDetail: getYearComparisonDetail(),
    },
    {
      label: 'Species',
      value: character.species,
      status: attributes.species,
    },
    {
      label: 'Type',
      value: character.type,
      status: attributes.type,
    },
    {
      label: 'Color',
      value: character.mainColor,
      status: attributes.mainColor,
    },
    {
      label: 'Group',
      value: character.group,
      status: attributes.group,
    },
    {
      label: 'Role',
      value: character.role,
      status: attributes.role,
    },
    {
      label: 'Animatronic',
      value: character.isAnimatronic,
      status: attributes.isAnimatronic,
    },
  ]

  return (
    <div className="grid grid-cols-9 gap-1 sm:gap-2 py-1 w-full justify-items-center">
      {cells.map((cell, index) => (
        <AttributeCell
          key={cell.label}
          label={cell.label}
          value={cell.value}
          status={cell.status}
          delayIndex={index}
          comparisonDetail={cell.comparisonDetail}
          character={cell.label === 'Character' ? character : undefined}
        />
      ))}
    </div>
  )
}
export default GuessRow
