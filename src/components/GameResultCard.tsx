import React, { useState } from 'react'
import type { Character, GuessResult } from '../types/character'
import { Copy, Check, RotateCcw, Award, Play, ExternalLink } from 'lucide-react'
import { CharacterAvatar } from './CharacterAvatar'

interface GameResultCardProps {
  guesses: GuessResult[]
  secretCharacter: Character
  isFreePlay: boolean
  dayNumber: number
  onReset: () => void
  switchToFreePlay: () => void
}

export const GameResultCard: React.FC<GameResultCardProps> = ({
  guesses,
  secretCharacter,
  isFreePlay,
  dayNumber,
  onReset,
  switchToFreePlay,
}) => {
  const [copied, setCopied] = useState(false)

  // Generate shareable emoji text
  const generateShareText = () => {
    const header = isFreePlay
      ? `FNAFdle (Free Play) - ${guesses.length} guesses\n`
      : `FNAFdle Daily #${dayNumber} - ${guesses.length} guesses\n`

    const grid = guesses
      .map((guess) => {
        const attrs = guess.attributes
        const order = [
          attrs.name,
          attrs.firstGame,
          attrs.releaseYear,
          attrs.species,
          attrs.type,
          attrs.mainColor,
          attrs.group,
          attrs.role,
          attrs.isAnimatronic,
        ]
        return order
          .map((status) => {
            if (status === 'correct') return '🟩'
            if (status === 'partial') return '🟨'
            return '⬛'
          })
          .join('')
      })
      .join('\n')

    return `${header}${grid}\n\nPlay at: ${window.location.origin}`
  }

  const handleCopy = () => {
    const text = generateShareText()
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4 mb-8 select-none animate-fadeIn">
      <div className="bg-[#0e0e14]/90 border-2 border-emerald-900 rounded-2xl p-6 text-center bleed-glow relative overflow-hidden backdrop-blur-md">
        
        {/* Animated Background Lights */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>

        {/* Victory Icon Indicator */}
        <div className="mx-auto w-14 h-14 bg-emerald-950/50 border border-emerald-850 rounded-full flex items-center justify-center mb-4 text-emerald-400 animate-bounce">
          <Award className="w-8 h-8" />
        </div>

        {/* Title / Congratulations */}
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 uppercase tracking-widest mb-1">
          IT'S A MATCH!
        </h2>
        <p className="text-zinc-400 font-sans text-sm mb-4">
          You guessed the secret character in <span className="font-bold text-emerald-400">{guesses.length}</span> attempts!
        </p>

        {/* Correct Character Summary Block */}
        <div className="bg-zinc-950/70 border border-zinc-900 rounded-xl p-4 mb-6 flex flex-col items-center gap-3">
          <span className="text-[10px] text-zinc-500 uppercase font-display tracking-wider">
            The Secret Character Was
          </span>

          <CharacterAvatar character={secretCharacter} size="lg" />

          <div className="flex flex-col items-center">
            <span className="font-display text-xl sm:text-2xl text-zinc-100 tracking-wide font-bold mb-1">
              {secretCharacter.name}
            </span>
            <span className="text-xs text-zinc-400 font-sans bg-zinc-900/60 py-1 px-3 border border-zinc-850/80 rounded-full mb-1">
              {secretCharacter.firstGame} ({secretCharacter.releaseYear})
            </span>

            {secretCharacter.image && secretCharacter.imagePageUrl && (
              <a
                href={secretCharacter.imagePageUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] text-zinc-500 hover:text-red-400 font-sans flex items-center gap-1 transition-colors duration-150 border-b border-dashed border-zinc-800 hover:border-red-950"
              >
                Image: Fandom Pizza Wiki
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>

        {/* Call to Actions / Sharing */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border font-display text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-emerald-900/40 border-emerald-700 text-emerald-300'
                : 'bg-zinc-900 border-zinc-800 hover:bg-zinc-850 text-zinc-200 hover:scale-[1.02]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Result
              </>
            )}
          </button>

          {isFreePlay ? (
            <button
              onClick={onReset}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-600 border-2 border-emerald-650 text-zinc-100 font-display text-sm font-semibold tracking-wider uppercase rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-emerald-950/20"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          ) : (
            <button
              onClick={switchToFreePlay}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-purple-700 hover:bg-purple-600 border-2 border-purple-650 text-zinc-100 font-display text-sm font-semibold tracking-wider uppercase rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-purple-950/20"
            >
              <Play className="w-4 h-4" />
              Try Free Play
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
export default GameResultCard
