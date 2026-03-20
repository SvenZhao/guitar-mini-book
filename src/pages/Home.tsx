import React from 'react'
import { useUserStore } from '../stores/userStore'
import { useLessonStore } from '../stores/lessonStore'
import ProgressBar from '../components/Progress/ProgressBar'
import LessonCard from '../components/Lesson/LessonCard'

interface HomeProps {
  onNavigate: (page: 'practice' | 'course' | 'tools') => void
}

export default function Home({ onNavigate }: HomeProps) {
  const { stats, currentStage, currentLesson, completedLessons } = useUserStore()
  const { lessons } = useLessonStore()

  const currentLessonData = lessons.find(
    l => l.stage === currentStage && l.lesson === currentLesson
  )

  const completedCount = completedLessons.length
  const totalLessons = lessons.length
  const overallProgress = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0

  return (
    <div className="p-4 space-y-6">
      {/* 头部 */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] bg-clip-text text-transparent">
          吉他地图
        </h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">
          建立音程关系的身体记忆
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[var(--color-surface)] rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-[var(--color-primary)]">{stats.streakDays}</div>
          <div className="text-xs text-[var(--color-muted)]">连续天数</div>
        </div>
        <div className="bg-[var(--color-surface)] rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-[var(--color-secondary)]">{stats.totalMinutes}</div>
          <div className="text-xs text-[var(--color-muted)]">练习分钟</div>
        </div>
        <div className="bg-[var(--color-surface)] rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-[var(--color-accent)]">{completedCount}/{totalLessons}</div>
          <div className="text-xs text-[var(--color-muted)]">已完成</div>
        </div>
      </div>

      {/* 总体进度 */}
      <div className="bg-[var(--color-surface)] rounded-xl p-4">
        <ProgressBar value={overallProgress} label="总体进度" />
      </div>

      {/* 当前课程 */}
      {currentLessonData && (
        <div className="space-y-3">
          <h2 className="text-lg font-medium">继续学习</h2>
          <LessonCard
            lesson={currentLessonData}
            isCompleted={completedLessons.includes(currentLessonData.id)}
            isCurrent={true}
            onClick={() => onNavigate('practice')}
          />
        </div>
      )}

      {/* 快速入口 */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onNavigate('course')}
          className="bg-[var(--color-surface)] rounded-xl p-4 text-left hover:border-[var(--color-primary)] border border-transparent transition-colors"
        >
          <div className="text-lg font-medium">课程列表</div>
          <div className="text-sm text-[var(--color-muted)]">查看所有课程</div>
        </button>
        <button
          onClick={() => onNavigate('tools')}
          className="bg-[var(--color-surface)] rounded-xl p-4 text-left hover:border-[var(--color-primary)] border border-transparent transition-colors"
        >
          <div className="text-lg font-medium">指板工具</div>
          <div className="text-sm text-[var(--color-muted)]">速查音阶和弦</div>
        </button>
      </div>
    </div>
  )
}