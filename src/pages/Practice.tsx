import React, { useState, useCallback } from 'react'
import { useUserStore } from '../stores/userStore'
import { useLessonStore } from '../stores/lessonStore'
import Fretboard from '../components/Fretboard/Fretboard'
import AudioPlayer from '../components/Audio/AudioPlayer'
import StepIndicator from '../components/Lesson/StepIndicator'
import { getPitchAtPosition } from '../utils/pitchMapper'
import type { Step } from '../data/lessons'

export default function Practice() {
  const { currentStage, currentLesson, completeLesson } = useUserStore()
  const { lessons } = useLessonStore()

  const currentLessonData = lessons.find(
    l => l.stage === currentStage && l.lesson === currentLesson
  )

  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [sessionStartTime] = useState(Date.now())

  const currentStep: Step | null = currentLessonData?.steps[currentStepIndex] || null
  const nextStep: Step | null = currentLessonData?.steps[currentStepIndex + 1] || null

  const handleNextStep = useCallback(() => {
    if (!currentLessonData) return

    if (currentStepIndex < currentLessonData.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1)
    } else {
      // 完成课程
      const duration = Date.now() - sessionStartTime
      completeLesson(currentLessonData.id, duration, 85) // TODO: 计算真实准确率
      setCurrentStepIndex(0)
    }
  }, [currentStepIndex, currentLessonData, completeLesson, sessionStartTime])

  const handlePrevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1)
    }
  }, [currentStepIndex])

  const handlePositionClick = useCallback((string: number, fret: number) => {
    const pitch = getPitchAtPosition(string, fret)
    // TODO: 播放这个音
    console.log(`Clicked: String ${string}, Fret ${fret} = ${pitch}`)
  }, [])

  if (!currentLessonData) {
    return (
      <div className="p-4 text-center">
        <p className="text-[var(--color-muted)]">请先选择课程</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* 头部 */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-medium">{currentLessonData.title}</h1>
            <p className="text-sm text-[var(--color-muted)]">
              第{currentLesson.lesson}课 · {currentLessonData.noteCount}音练习
            </p>
          </div>
          <div className="text-2xl font-mono text-[var(--color-primary)]">
            {currentStepIndex + 1}/{currentLessonData.steps.length}
          </div>
        </div>
      </div>

      {/* 步骤指示器 */}
      <StepIndicator
        steps={currentLessonData.steps.map(s => s.type)}
        currentIndex={currentStepIndex}
      />

      {/* 指板图 */}
      <div className="p-4 bg-[var(--color-surface)]">
        <Fretboard
          highlightPositions={currentStep?.highlightPositions}
          showFretNumbers={true}
          showStringNames={true}
          onPositionClick={handlePositionClick}
        />
      </div>

      {/* 当前步骤内容 */}
      {currentStep && (
        <div className="flex-1 p-4 space-y-4">
          {/* 步骤类型标签 */}
          <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-primary)]/20 text-[var(--color-primary)]">
            {currentStep.type === 'listen' && '听'}
            {currentStep.type === 'find' && '找'}
            {currentStep.type === 'degree' && '级'}
            {currentStep.type === 'play' && '弹'}
            {currentStep.type === 'transform' && '变'}
          </div>

          {/* 指令 */}
          <p className="text-lg">{currentStep.instruction}</p>

          {/* 音频播放 */}
          <AudioPlayer
            pitch={currentLessonData.notes[0] || 'C'}
            onPlay={() => setIsPlaying(true)}
            isPlaying={isPlaying}
          />

          {/* 下一个步骤预览 */}
          {nextStep && (
            <div className="text-sm text-[var(--color-muted)] p-3 bg-zinc-800/50 rounded-lg">
              <span className="text-xs">下一步：</span>
              {nextStep.instruction}
            </div>
          )}
        </div>
      )}

      {/* 底部操作栏 */}
      <div className="p-4 border-t border-zinc-800 flex gap-3">
        <button
          onClick={handlePrevStep}
          disabled={currentStepIndex === 0}
          className="flex-1 py-3 rounded-xl bg-zinc-700 text-white disabled:opacity-30 disabled:cursor-not-allowed"
        >
          上一步
        </button>
        <button
          onClick={handleNextStep}
          className="flex-1 py-3 rounded-xl bg-[var(--color-primary)] text-white"
        >
          {currentStepIndex === currentLessonData.steps.length - 1 ? '完成课程' : '下一步'}
        </button>
      </div>
    </div>
  )
}