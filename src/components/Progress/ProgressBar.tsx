import React from 'react'

interface ProgressBarProps {
  value: number  // 0-100
  label?: string
}

export default function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm mb-1">
          <span className="text-[var(--color-muted)]">{label}</span>
          <span className="text-[var(--color-text)]">{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}