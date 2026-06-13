import React from 'react'
import type { MatchStatus, Character } from '../types/character'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { CharacterAvatar } from './CharacterAvatar'

interface AttributeCellProps {
  label: string
  value: string | number | boolean
  status: MatchStatus
  delayIndex: number // Used to stagger the flip animations
  comparisonDetail?: 'higher' | 'lower' | null // For numeric comparisons like releaseYear
  character?: Character
}

export const AttributeCell: React.FC<AttributeCellProps> = ({
  label,
  value,
  status,
  delayIndex,
  comparisonDetail,
  character,
}) => {
  // Determine Tailwind background and text colors based on match status
  const getStatusClasses = () => {
    switch (status) {
      case 'correct':
        return 'bg-emerald-700/90 text-white border-emerald-600 shadow-md shadow-emerald-900/10'
      case 'partial':
        return 'bg-amber-600/90 text-white border-amber-500 shadow-md shadow-amber-900/10'
      case 'incorrect':
      default:
        return 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60'
    }
  }

  // Format boolean displays nicely
  const displayValue = () => {
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No'
    }
    return value
  }

  // Animation delay calculation (each column flips slightly after the previous one)
  const animationDelay = `${delayIndex * 150}ms`

  return (
    <div
      className={`w-full aspect-square flex flex-col items-center justify-center border text-center rounded-xl transition-all duration-300 select-none cell-flip overflow-hidden ${
        character ? 'p-0' : 'p-1 sm:p-2'
      } ${getStatusClasses()}`}
      style={{
        animationDelay,
        animationFillMode: 'backwards',
      }}
      title={label}
    >
      {character ? (
        <CharacterAvatar character={character} size="full" />
      ) : (
        /* Main value display */
        <span className="text-[10px] sm:text-xs md:text-sm font-bold font-sans break-words line-clamp-2 max-w-full flex items-center justify-center gap-0.5 sm:gap-1">
          {displayValue()}

          {/* Release year helper arrows */}
          {comparisonDetail === 'higher' && (
            <span title="Secret character is older (lower year)">
              <ArrowDown className="w-3.5 h-3.5 text-zinc-300 animate-bounce" />
            </span>
          )}
          {comparisonDetail === 'lower' && (
            <span title="Secret character is newer (higher year)">
              <ArrowUp className="w-3.5 h-3.5 text-zinc-300 animate-bounce" />
            </span>
          )}
        </span>
      )}
    </div>
  )
}
export default AttributeCell
