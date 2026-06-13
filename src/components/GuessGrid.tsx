import React from 'react'
import type { GuessResult, Character } from '../types/character'
import { GuessRow } from './GuessRow'

interface GuessGridProps {
  guesses: GuessResult[]
  secretCharacter: Character
}

export const GuessGrid: React.FC<GuessGridProps> = ({ guesses, secretCharacter }) => {
  // Column titles matching the cells order
  const columns = [
    'Character',
    'First Game',
    'Year',
    'Species',
    'Type',
    'Color',
    'Group',
    'Role',
    'Animatronic',
  ]

  if (guesses.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col items-center justify-center border border-zinc-800/40 bg-[#0d0d12]/40 rounded-2xl text-center select-none backdrop-blur-sm">
        <p className="text-zinc-400 font-sans text-base max-w-sm tracking-wide">
          Start typing a character in the search bar to make your first guess!
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-10">
      {/* Scrollable container on mobile, fluid on desktop */}
      <div className="overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 rounded-xl border border-zinc-900/60 bg-[#07070a]/60 p-2 sm:p-4 backdrop-blur-sm">
        <div className="min-w-[600px] sm:min-w-0 w-full">
          {/* Table Headers (Desktop and scrolled view) */}
          <div className="grid grid-cols-9 gap-1 sm:gap-2 border-b border-zinc-800/60 pb-3 mb-3 text-center justify-items-center">
            {columns.map((col) => (
              <div
                key={col}
                className="w-full text-[9px] sm:text-[10px] md:text-xs font-display font-semibold uppercase tracking-wider text-zinc-500 py-1"
              >
                {col}
              </div>
            ))}
          </div>

          {/* List of guesses (newest at the top to let players see their latest guess immediately!) */}
          <div className="flex flex-col gap-1.5">
            {guesses.slice().reverse().map((guess) => (
              <GuessRow
                key={guess.character.id}
                guessResult={guess}
                secretCharacter={secretCharacter}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default GuessGrid
