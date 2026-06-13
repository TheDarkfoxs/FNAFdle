import React from 'react'
import { Calendar, Play, Sliders } from 'lucide-react'

interface GameHeaderProps {
  isFreePlay: boolean
  devMode: boolean
  toggleDevMode: () => void
  toggleFreePlay: () => void
  dayNumber: number
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  isFreePlay,
  devMode,
  toggleDevMode,
  toggleFreePlay,
  dayNumber,
}) => {
  return (
    <header className="w-full max-w-4xl mx-auto mb-8 pt-8 px-4 flex flex-col items-center text-center select-none relative">
      {/* Dev Mode toggle indicator in the top right corner */}
      <button
        onClick={toggleDevMode}
        className={`absolute top-4 right-4 p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
          devMode
            ? 'bg-purple-950/40 text-purple-400 border-purple-800 hover:bg-purple-900/50 box-glow-purple'
            : 'bg-zinc-900/30 text-zinc-600 border-zinc-800 hover:text-zinc-500 hover:border-zinc-700'
        }`}
        title="Toggle Development Controls"
      >
        <Sliders className="w-5 h-5" />
      </button>

      {/* Logo Image */}
      <div className="mb-2 select-none pointer-events-none">
        <img
          src="/FNAFdle-logo.png"
          alt="FNAFdle Logo"
          className="h-32 sm:h-44 md:h-52 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]"
        />
      </div>

      {/* Subtitle */}
      <p className="text-zinc-400 font-sans text-sm md:text-base tracking-wide max-w-md mt-1">
        A FNAF Character Guessing Game.
      </p>

      {/* Mode Selectors / Badges */}
      <div className="flex gap-3 mt-5">
        <button
          onClick={() => {
            if (isFreePlay) toggleFreePlay()
          }}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
            !isFreePlay
              ? 'bg-red-950/40 text-red-400 border-red-900/50 box-glow-red font-bold'
              : 'bg-zinc-900/40 text-zinc-500 border-zinc-800/80 hover:text-zinc-300 hover:bg-zinc-850'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          Daily #{dayNumber}
        </button>

        <button
          onClick={() => {
            if (!isFreePlay) toggleFreePlay()
          }}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
            isFreePlay
              ? 'bg-purple-950/40 text-purple-400 border-purple-900/50 box-glow-purple font-bold'
              : 'bg-zinc-900/40 text-zinc-500 border-zinc-800/80 hover:text-zinc-300 hover:bg-zinc-850'
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          Free Play Mode
        </button>
      </div>
    </header>
  )
}
export default GameHeader
