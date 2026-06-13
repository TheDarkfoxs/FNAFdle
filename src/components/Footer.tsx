import React from 'react'
import { Heart } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-4xl mx-auto mt-auto py-8 px-4 text-center select-none text-zinc-600 font-sans text-xs tracking-wider border-t border-zinc-950">
      <div className="flex flex-col items-center gap-3">
        <p className="flex items-center gap-1.5 justify-center flex-wrap">
          Developed with <Heart className="w-3 h-3 text-red-700 fill-red-700 animate-pulse" /> by{' '}
          <a 
            href="https://github.com/TheDarkfoxs" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-zinc-400 hover:text-zinc-200 transition-colors underline underline-offset-4 font-semibold"
          >
            TheDarkfox
          </a>{' '}
          as a portfolio demonstration.
        </p>
        <p className="max-w-xl leading-relaxed text-zinc-700">
          Disclaimer: Character data and images may reference community-maintained Fandom Wiki pages. 
          Five Nights at Freddy’s and all characters are properties of Scott Cawthon and their respective owners. 
          This is a fan-made, non-commercial educational project for portfolio demonstration.
        </p>
      </div>
    </footer>
  )
}
export default Footer
