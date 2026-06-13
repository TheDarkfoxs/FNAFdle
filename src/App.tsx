import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import { characters } from './data/characters.with-images'
import type { Character, GuessResult } from './types/character'
import { compareCharacters } from './utils/compareCharacters'
import { getDailyCharacter, getRandomCharacter } from './utils/dailyCharacter'

// Core components
import GameHeader from './components/GameHeader'
import CharacterSearch from './components/CharacterSearch'
import GuessGrid from './components/GuessGrid'
import Legend from './components/Legend'
import GameResultCard from './components/GameResultCard'
import Footer from './components/Footer'

// LocalStorage Keys
const DAILY_STORAGE_KEY = 'fnafdle_daily_save_state'
const FREEPLAY_STORAGE_KEY = 'fnafdle_freeplay_save_state'

function App() {
  const [isFreePlay, setIsFreePlay] = useState<boolean>(false)
  const [devMode, setDevMode] = useState<boolean>(false)
  const [secretCharacter, setSecretCharacter] = useState<Character>(characters[0])
  const [guesses, setGuesses] = useState<GuessResult[]>([])
  const [gameState, setGameState] = useState<'playing' | 'won'>('playing')
  const [dayNumber, setDayNumber] = useState<number>(1)
  const [showSpoiler, setShowSpoiler] = useState<boolean>(false)

  // 1. Initial Load: Pick Daily Character & Restore States
  useEffect(() => {
    const dailyInfo = getDailyCharacter()
    setDayNumber(dailyInfo.dayNumber)

    // Check localStorage for daily progress
    const savedDaily = localStorage.getItem(DAILY_STORAGE_KEY)
    if (savedDaily && !isFreePlay) {
      try {
        const parsed = JSON.parse(savedDaily)
        // Only restore if the saved day number matches today's day number
        if (parsed.dayNumber === dailyInfo.dayNumber) {
          setSecretCharacter(dailyInfo.character)
          setGuesses(parsed.guesses)
          setGameState(parsed.gameState)
          return
        } else {
          // Stale day, clear local storage
          localStorage.removeItem(DAILY_STORAGE_KEY)
        }
      } catch (e) {
        console.error('Error parsing daily save state:', e)
      }
    }

    // Default: Set daily character on load
    if (!isFreePlay) {
      setSecretCharacter(dailyInfo.character)
      setGuesses([])
      setGameState('playing')
    }
  }, [isFreePlay])

  // 2. Handle Free Play Load/Restore
  useEffect(() => {
    if (isFreePlay) {
      const savedFree = localStorage.getItem(FREEPLAY_STORAGE_KEY)
      if (savedFree) {
        try {
          const parsed = JSON.parse(savedFree)
          // Ensure secret character exists in current dataset
          const exists = characters.find((c) => c.id === parsed.secretCharacterId)
          if (exists) {
            setSecretCharacter(exists)
            setGuesses(parsed.guesses)
            setGameState(parsed.gameState)
            return
          }
        } catch (e) {
          console.error('Error parsing free play save state:', e)
        }
      }
      // If no save state or parsing failed, start fresh free play
      startNewFreePlayGame()
    }
  }, [isFreePlay])

  // 3. Save progress to LocalStorage when guesses or status change
  useEffect(() => {
    if (isFreePlay) {
      localStorage.setItem(
        FREEPLAY_STORAGE_KEY,
        JSON.stringify({
          secretCharacterId: secretCharacter.id,
          guesses,
          gameState,
        })
      )
    } else {
      localStorage.setItem(
        DAILY_STORAGE_KEY,
        JSON.stringify({
          dayNumber,
          guesses,
          gameState,
        })
      )
    }
  }, [guesses, gameState, secretCharacter, isFreePlay, dayNumber])

  // 4. Trigger confetti explosion when won
  useEffect(() => {
    if (gameState === 'won') {
      const duration = 2.5 * 1000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 }

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min
      }

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        // since particles fall down, animate a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }))
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }))
      }, 250)

      return () => clearInterval(interval)
    }
  }, [gameState])

  // 5. Start a new Free Play game
  const startNewFreePlayGame = () => {
    const nextChar = getRandomCharacter(secretCharacter?.id)
    setSecretCharacter(nextChar)
    setGuesses([])
    setGameState('playing')
    setShowSpoiler(false)
  }

  // 6. Handle Guess Submission
  const handleGuess = (guessedChar: Character) => {
    if (gameState === 'won') return

    // Perform comparison
    const result = compareCharacters(guessedChar, secretCharacter)
    const newGuesses = [...guesses, result]
    setGuesses(newGuesses)

    // Check for win
    if (guessedChar.id === secretCharacter.id) {
      setGameState('won')
    }
  }

  // 7. Developer Cheat Overrides
  const triggerCheatWin = () => {
    if (gameState === 'won') return
    handleGuess(secretCharacter)
  }

  const handleCheatReveal = () => {
    setShowSpoiler((prev) => !prev)
  }

  const handleCheatForceReset = () => {
    if (isFreePlay) {
      startNewFreePlayGame()
    } else {
      // Re-load daily character, clear guesses
      const dailyInfo = getDailyCharacter()
      setSecretCharacter(dailyInfo.character)
      setGuesses([])
      setGameState('playing')
      setShowSpoiler(false)
      localStorage.removeItem(DAILY_STORAGE_KEY)
    }
  }

  const guessedIds = guesses.map((g) => g.character.id)

  return (
    <div className="min-h-screen flex flex-col bg-[#050508] crt-effect text-zinc-100 font-sans pb-6">
      {/* Retro Horror Scanline Overlay */}
      <div className="scanline-overlay"></div>

      {/* Header component */}
      <GameHeader
        isFreePlay={isFreePlay}
        devMode={devMode}
        toggleDevMode={() => setDevMode((prev) => !prev)}
        toggleFreePlay={() => {
          setIsFreePlay((prev) => !prev)
          setShowSpoiler(false)
        }}
        dayNumber={dayNumber}
      />

      {/* Developer Console (visible only when devMode is toggled) */}
      {devMode && (
        <div className="w-full max-w-lg mx-auto px-4 mb-6 z-40 select-none animate-fadeIn">
          <div className="bg-[#120a1c]/80 border border-purple-900/60 rounded-xl p-4 box-glow-purple text-center">
            <h3 className="font-display text-xs text-purple-400 font-bold uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5">
              <span>⚡ Developer Controls ⚡</span>
            </h3>
            
            <div className="text-xs text-zinc-400 mb-3 leading-relaxed">
              Secret Character:{' '}
              <span
                onClick={handleCheatReveal}
                className={`font-mono font-bold cursor-pointer rounded px-2 py-0.5 transition-all duration-150 ${
                  showSpoiler
                    ? 'bg-purple-950/60 text-purple-300 border border-purple-800'
                    : 'bg-zinc-850 hover:bg-zinc-800 text-transparent selection:text-transparent border border-zinc-800'
                }`}
                title="Click to reveal"
              >
                {secretCharacter.name}
              </span>
              <span className="block text-[10px] text-zinc-500 mt-1">
                (Click the black box above to reveal name)
              </span>
            </div>

            <div className="flex gap-2 justify-center">
              <button
                onClick={triggerCheatWin}
                disabled={gameState === 'won'}
                className="px-3 py-1.5 bg-purple-900 hover:bg-purple-800 text-purple-200 border border-purple-700 text-xs font-semibold rounded-lg uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all duration-150 hover:scale-[1.02]"
              >
                Cheat Win
              </button>
              <button
                onClick={handleCheatForceReset}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 border border-zinc-800 text-xs font-semibold rounded-lg uppercase tracking-wider cursor-pointer transition-all duration-150 hover:scale-[1.02]"
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}

      {/* If Won, Show Result Card */}
      {gameState === 'won' && (
        <GameResultCard
          guesses={guesses}
          secretCharacter={secretCharacter}
          isFreePlay={isFreePlay}
          dayNumber={dayNumber}
          onReset={startNewFreePlayGame}
          switchToFreePlay={() => setIsFreePlay(true)}
        />
      )}

      {/* Suggestion autocomplete search bar */}
      <CharacterSearch
        characters={characters}
        guessedIds={guessedIds}
        onGuess={handleGuess}
        disabled={gameState === 'won'}
      />

      {/* Semantics Legend */}
      <Legend />

      {/* Main attempts table grid */}
      <GuessGrid guesses={guesses} secretCharacter={secretCharacter} />

      {/* Disclaimer and Author details */}
      <Footer />
    </div>
  )
}

export default App
