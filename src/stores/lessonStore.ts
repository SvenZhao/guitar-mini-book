/**
 * 课程数据状态管理
 */
import { create } from 'zustand'

// 前向声明，避免循环依赖
export interface Lesson {
  id: string
  stage: number
  lesson: number
  noteCount: number
  title: string
  description: string
  notes: string[]
  melody: number[]
  chords: number[]
  tempo: number
  steps: Step[]
}

export interface Step {
  type: 'listen' | 'find' | 'degree' | 'play' | 'transform'
  instruction: string
  targetNotes?: number[]
  highlightPositions?: Array<{string: number, fret: number}>
  expectedAction?: string
}

interface LessonState {
  lessons: Lesson[]
  currentLesson: Lesson | null

  getLessonById: (id: string) => Lesson | undefined
  getLessonsByStage: (stage: number) => Lesson[]
  setCurrentLesson: (lesson: Lesson | null) => void
  setLessons: (lessons: Lesson[]) => void
}

export const useLessonStore = create<LessonState>((set, get) => ({
  lessons: [],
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

  setLessons: (lessons) => {
    set({ lessons })
  },
}))