import React from 'react'

type StepType = 'listen' | 'find' | 'degree' | 'play' | 'transform'

const STEP_LABELS: Record<StepType, string> = {
  'listen': '听',
  'find': '找',
  'degree': '级',
  'play': '弹',
  'transform': '变',
}

interface StepIndicatorProps {
  steps: StepType[]
  currentIndex: number
}

export default function StepIndicator({ steps, currentIndex }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-1 p-3">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex
        const isCurrent = index === currentIndex

        return (
          <React.Fragment key={index}>
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all
                ${isCompleted
                  ? 'bg-green-600 text-white'
                  : isCurrent
                    ? 'bg-[var(--color-primary)] text-white ring-2 ring-[var(--color-primary)]/30'
                    : 'bg-zinc-700 text-[var(--color-muted)]'
                }
              `}
            >
              {isCompleted ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                STEP_LABELS[step]
              )}
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-4 h-0.5 ${
                  index < currentIndex ? 'bg-green-600' : 'bg-zinc-700'
                }`}
              />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}