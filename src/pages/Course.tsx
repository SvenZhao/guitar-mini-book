import React from 'react'
import { useUserStore } from '../stores/userStore'
import { useLessonStore } from '../stores/lessonStore'
import LessonCard from '../components/Lesson/LessonCard'

const STAGE_NAMES: Record<number, string> = {
  1: '三音（和弦音）',
  2: '五音（音阶）',
  3: '七音（完整音阶）',
  4: '扩展音（即兴）',
}

export default function Course() {
  const {
    currentStage,
    currentLesson,
    completedLessons,
    setCurrentProgress,
  } = useUserStore()
  const { lessons } = useLessonStore()

  const handleLessonClick = (stage: number, lesson: number) => {
    setCurrentProgress(stage, lesson)
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold">课程</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">
          四阶段递进学习系统
        </p>
      </div>

      {/* 阶段列表 */}
      {[1, 2, 3, 4].map(stage => {
        const stageLessons = lessons.filter(l => l.stage === stage)
        const stageCompleted = stageLessons.length > 0 && stageLessons.every(l =>
          completedLessons.includes(l.id)
        )
        const stageInProgress = stageLessons.some(l =>
          l.stage === currentStage && l.lesson === currentLesson
        )

        return (
          <div key={stage} className="space-y-3">
            {/* 阶段标题 */}
            <div className="flex items-center gap-3">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${stageCompleted
                  ? 'bg-green-600 text-white'
                  : stageInProgress
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-zinc-700 text-[var(--color-muted)]'
                }
              `}>
                {stage}
              </div>
              <div>
                <div className="font-medium">第{stage}阶段</div>
                <div className="text-sm text-[var(--color-muted)]">
                  {STAGE_NAMES[stage]}
                </div>
              </div>
              {stageCompleted && (
                <div className="ml-auto text-green-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>

            {/* 课程卡片 */}
            <div className="space-y-2">
              {stageLessons.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  isCompleted={completedLessons.includes(lesson.id)}
                  isCurrent={lesson.stage === currentStage && lesson.lesson === currentLesson}
                  onClick={() => handleLessonClick(lesson.stage, lesson.lesson)}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}