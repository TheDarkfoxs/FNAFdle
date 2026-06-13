import React, { useState, useEffect } from 'react'
import type { Character } from '../types/character'

interface CharacterAvatarProps {
  character: Character
  size?: 'sm' | 'md' | 'lg' | 'full'
  showName?: boolean
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  character,
  size = 'md',
  showName = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false)

  // Reset error state when character or image changes
  useEffect(() => {
    setImgFailed(false)
  }, [character.image, character.id])

  // Extract initials for the fallback placeholder
  const getInitials = (name: string) => {
    // Skip prefixes:
    const parts = name.replace(/^(the|toy|glamrock|funtime)\s+/i, '').split(/\s+/)
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name.slice(0, 2).toUpperCase()
  }

  // Determine size classes
  const getSizeClasses = () => {
    switch (size) {
      case 'full':
        return {
          container: 'w-full h-full text-base sm:text-xl rounded-none border-0',
          img: 'w-full h-full',
        }
      case 'sm':
        return {
          container: 'w-8 h-8 text-[10px]',
          img: 'w-8 h-8',
        }
      case 'lg':
        return {
          container: 'w-24 h-24 sm:w-32 sm:h-32 text-2xl sm:text-3xl border-2 border-zinc-800/80 box-glow-red',
          img: 'w-24 h-24 sm:w-32 sm:h-32',
        }
      case 'md':
      default:
        return {
          container: 'w-12 h-12 text-sm border border-zinc-800/60',
          img: 'w-12 h-12',
        }
    }
  }

  const sizes = getSizeClasses()
  const hasImage = character.image && !imgFailed

  const renderInner = () => (
    <div
      className={`relative flex items-center justify-center shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 text-zinc-500 font-display font-bold select-none ${sizes.container}`}
    >
      {hasImage ? (
        <img
          src={character.image}
          alt={character.name}
          onError={() => setImgFailed(true)}
          referrerPolicy="no-referrer"
          className={`object-cover object-top select-none transition-opacity duration-300 ${sizes.img}`}
        />
      ) : (
        /* Creepy blood-red text placeholder for fallback */
        <span className="text-red-800/80 tracking-wider text-glow-red animate-pulse">
          {getInitials(character.name)}
        </span>
      )}
    </div>
  )

  if (size === 'full') {
    return renderInner()
  }

  return (
    <div className="flex items-center gap-2">
      {renderInner()}
      {showName && (
        <span className="font-semibold text-zinc-200 text-sm sm:text-base font-sans truncate">
          {character.name}
        </span>
      )}
    </div>
  )
}

export default CharacterAvatar
