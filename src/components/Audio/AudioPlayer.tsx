import React from 'react'

interface AudioPlayerProps {
  pitch: string
  onPlay: () => void
  isPlaying: boolean
}

export default function AudioPlayer({ pitch, onPlay, isPlaying }: AudioPlayerProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onPlay}
        disabled={isPlaying}
        className={`
          w-12 h-12 rounded-full flex items-center justify-center
          transition-all duration-200
          ${isPlaying
            ? 'bg-[var(--color-primary)] opacity-50 cursor-not-allowed'
            : 'bg-[var(--color-primary)] hover:bg-indigo-500 active:scale-95'
          }
        `}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.5 5.5L14 10l-7.5 4.5V5.5z" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.5 5.5L14 10l-7.5 4.5V5.5z" />
          </svg>
        )}
      </button>
      <div className="text-sm">
        <span className="text-[var(--color-muted)]">当前音：</span>
        <span className="font-mono text-lg">{pitch}</span>
      </div>
    </div>
  )
}