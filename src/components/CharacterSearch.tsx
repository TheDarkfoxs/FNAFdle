import React, { useState, useEffect, useRef } from 'react'
import { Search, Sparkles } from 'lucide-react'
import type { Character } from '../types/character'
import { CharacterAvatar } from './CharacterAvatar'

interface CharacterSearchProps {
  characters: Character[]
  guessedIds: string[]
  onGuess: (character: Character) => void
  disabled: boolean
}

export const CharacterSearch: React.FC<CharacterSearchProps> = ({
  characters,
  guessedIds,
  onGuess,
  disabled,
}) => {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [filtered, setFiltered] = useState<Character[]>([])
  const [activeIndex, setActiveIndex] = useState(-1)
  const [error, setError] = useState<string | null>(null)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Filter characters based on search query and already guessed characters
  useEffect(() => {
    if (!query.trim()) {
      // Show first 6 unguessed characters as default suggestions when focused
      const unguessed = characters.filter((c) => !guessedIds.includes(c.id))
      setFiltered(unguessed.slice(0, 6))
      return
    }

    const filteredList = characters.filter(
      (c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) &&
        !guessedIds.includes(c.id)
    )
    setFiltered(filteredList)
    setActiveIndex(0) // Reset active suggestion index to the top
  }, [query, characters, guessedIds])

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleGuessSubmit = (char: Character) => {
    onGuess(char)
    setQuery('')
    setIsOpen(false)
    setActiveIndex(-1)
    setError(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIsOpen(true)
      setActiveIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : prev))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (isOpen && activeIndex >= 0 && activeIndex < filtered.length) {
        handleGuessSubmit(filtered[activeIndex])
      } else {
        // Try exact match or show error
        const exactMatch = characters.find(
          (c) => c.name.toLowerCase() === query.trim().toLowerCase()
        )
        if (exactMatch) {
          if (guessedIds.includes(exactMatch.id)) {
            setError('You already guessed this character.')
          } else {
            handleGuessSubmit(exactMatch)
          }
        } else {
          if (query.trim()) {
            setError('Character not found.')
          }
        }
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (disabled || !query.trim()) return

    const exactMatch = characters.find(
      (c) => c.name.toLowerCase() === query.trim().toLowerCase()
    )

    if (exactMatch) {
      if (guessedIds.includes(exactMatch.id)) {
        setError('You already guessed this character.')
      } else {
        handleGuessSubmit(exactMatch)
      }
    } else {
      setError('Character not found.')
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4 mb-6 z-40 relative" ref={containerRef}>
      <form onSubmit={handleManualSubmit} className="flex gap-2 flex-col sm:flex-row">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-500">
            <Search className="w-5 h-5" />
          </div>
          <input
            ref={inputRef}
            type="text"
            className={`w-full bg-[#0d0d12]/95 border-2 ${
              error ? 'border-red-900 focus:border-red-500' : 'border-zinc-800 focus:border-red-800'
            } text-zinc-100 rounded-xl py-3 pl-10 pr-4 text-base placeholder-zinc-500 outline-none transition-all duration-300 font-sans tracking-wide ${
              disabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            placeholder={
              disabled ? 'You guessed it! Game completed.' : 'Type a FNAF character name...'
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setError(null)
              setIsOpen(true)
            }}
            onFocus={() => {
              if (!disabled) setIsOpen(true)
            }}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !query.trim()}
          className={`px-6 py-3 bg-red-700 hover:bg-red-600 text-zinc-100 font-display font-semibold tracking-wider uppercase rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 shadow-md ${
            disabled || !query.trim()
              ? 'opacity-40 cursor-not-allowed bg-zinc-850 text-zinc-500 border border-zinc-800'
              : 'hover:scale-[1.02] active:scale-95 text-glow-red hover:shadow-red-900/20'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Guess
        </button>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {isOpen && filtered.length > 0 && !disabled && (
        <ul className="absolute left-4 right-4 top-full mt-2 bg-[#0c0d12]/98 border border-zinc-850 rounded-xl max-h-60 overflow-y-auto z-50 shadow-2xl py-1 backdrop-blur-md">
          {filtered.map((char, index) => (
            <li
              key={char.id}
              onClick={() => handleGuessSubmit(char)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`px-4 py-2.5 cursor-pointer flex items-center justify-between text-left transition-colors duration-150 border-b border-zinc-900 last:border-b-0 ${
                index === activeIndex
                  ? 'bg-red-950/40 text-red-400 border-l-2 border-l-red-600 pl-3.5'
                  : 'text-zinc-300 hover:bg-zinc-900/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <CharacterAvatar character={char} size="sm" />
                <div>
                  <span className="font-semibold block text-sm sm:text-base font-sans">{char.name}</span>
                  <span className="text-xs text-zinc-500 font-sans">
                    {char.firstGame} • {char.species}
                  </span>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800 uppercase tracking-widest font-display scale-90">
                {char.group}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Suggestion empty state inside dropdown */}
      {isOpen && query.trim() && filtered.length === 0 && !disabled && (
        <div className="absolute left-4 right-4 top-full mt-2 bg-[#0c0d12]/98 border border-red-950 rounded-xl z-50 shadow-2xl p-4 text-center text-sm text-zinc-500 italic font-sans">
          No matches found
        </div>
      )}

      {/* Input Error Messages */}
      {error && (
        <div className="mt-2 text-center text-red-500 text-xs font-semibold uppercase tracking-wider font-sans select-none animate-shake">
          {error}
        </div>
      )}
    </div>
  )
}
export default CharacterSearch
