/**
 * 课程数据状态管理
 */
import { create } from 'zustand'
import { lessons, type Lesson, type Step } from '../data/lessons'

export type { Lesson, Step }

interface LessonState {
  lessons: Lesson[]
  currentLesson: Lesson | null

  getLessonById: (id: string) => Lesson | undefined
  getLessonsByStage: (stage: number) => Lesson[]
  setCurrentLesson: (lesson: Lesson | null) => void
}

export const useLessonStore = create<LessonState>((set, get) => ({
  lessons,
  currentLesson: null,

  getLessonById: (id) => {
    return get().lessons.find(l => l.id === id)
  },

  getLessonsByStage: (stage) => {
    return get().lessons.filter(l => l.stage === stage)
  },

  setCurrentLesson: (lesson) => {
    set({ currentLesson: lesson })
  },
}))