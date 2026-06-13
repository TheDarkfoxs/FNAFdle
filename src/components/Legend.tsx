import React from 'react'

export const Legend: React.FC = () => {
  return (
    <div className="w-full max-w-lg mx-auto px-4 mb-6 select-none">
      <div className="flex justify-center items-center gap-6 py-3 px-4 bg-[#0d0d12]/60 border border-zinc-900 rounded-xl text-xs sm:text-sm backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-emerald-700 border border-emerald-600 block shadow shadow-emerald-900/40"></span>
          <span className="text-zinc-400 font-sans">Correct</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-amber-600 border border-amber-500 block shadow shadow-amber-900/40"></span>
          <span className="text-zinc-400 font-sans">Partial</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-zinc-800 border border-zinc-700 block"></span>
          <span className="text-zinc-400 font-sans">Incorrect</span>
        </div>
      </div>
    </div>
  )
}
export default Legend
