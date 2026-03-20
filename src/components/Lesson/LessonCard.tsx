import React from 'react'
import type { Lesson } from '../../data/lessons'

interface LessonCardProps {
  lesson: Lesson
  isCompleted: boolean
  isCurrent: boolean
  onClick: () => void
}

export default function LessonCard({ lesson, isCompleted, isCurrent, onClick }: LessonCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left p-4 rounded-xl border transition-all duration-200
        ${isCurrent
          ? 'border-[var(--color-primary)] bg-indigo-950/50'
          : isCompleted
            ? 'border-green-600/30 bg-green-950/20'
            : 'border-zinc-700 bg-[var(--color-surface)] hover:border-zinc-500'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {/* 状态图标 */}
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center text-sm
          ${isCompleted
            ? 'bg-green-600 text-white'
            : isCurrent
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-zinc-700 text-[var(--color-muted)]'
          }
        `}>
          {isCompleted ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            lesson.lesson
          )}
        </div>

        {/* 内容 */}
        <div className="flex-1">
          <div className="font-medium">{lesson.title}</div>
          <div className="text-sm text-[var(--color-muted)]">{lesson.description}</div>
        </div>

        {/* 音符数 */}
        <div className="text-xs text-[var(--color-muted)]">
          {lesson.noteCount}音
        </div>
      </div>
    </button>
  )
}