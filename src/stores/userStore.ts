/**
 * 用户进度状态管理
 * 包含：当前进度、已完成课程、练习统计
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PracticeRecord {
  lessonId: string
  completedAt: number
  duration: number // 秒
  accuracy: number // 0-100
}

interface UserStats {
  totalMinutes: number
  streakDays: number
  lastPracticeDate: string
  accuracy: number
}

interface UserState {
  currentStage: number
  currentLesson: number
  completedLessons: string[]
  favorites: string[]
  practiceHistory: PracticeRecord[]
  stats: UserStats

  // Actions
  completeLesson: (lessonId: string, duration: number, accuracy: number) => void
  setCurrentProgress: (stage: number, lesson: number) => void
  toggleFavorite: (lessonId: string) => void
  resetProgress: () => void
}

const initialStats: UserStats = {
  totalMinutes: 0,
  streakDays: 0,
  lastPracticeDate: '',
  accuracy: 0,
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      currentStage: 1,
      currentLesson: 1,
      completedLessons: [],
      favorites: [],
      practiceHistory: [],
      stats: initialStats,

      completeLesson: (lessonId, duration, accuracy) => {
        const state = get()
        const today = new Date().toISOString().split('T')[0]
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

        // 计算连续天数
        let streakDays = state.stats.streakDays
        if (state.stats.lastPracticeDate === yesterday) {
          streakDays += 1
        } else if (state.stats.lastPracticeDate !== today) {
          streakDays = 1
        }

        // 更新统计
        const newTotalMinutes = state.stats.totalMinutes + Math.round(duration / 60)
        const totalRecords = state.practiceHistory.length + 1
        const newAccuracy = Math.round(
          (state.stats.accuracy * state.practiceHistory.length + accuracy) /
          totalRecords
        )

        set({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
          practiceHistory: [
            ...state.practiceHistory,
            { lessonId, completedAt: Date.now(), duration, accuracy }
          ],
          stats: {
            totalMinutes: newTotalMinutes,
            streakDays,
            lastPracticeDate: today,
            accuracy: newAccuracy,
          },
        })
      },

      setCurrentProgress: (stage, lesson) => {
        set({ currentStage: stage, currentLesson: lesson })
      },

      toggleFavorite: (lessonId) => {
        const state = get()
        const isFav = state.favorites.includes(lessonId)
        set({
          favorites: isFav
            ? state.favorites.filter(id => id !== lessonId)
            : [...state.favorites, lessonId]
        })
      },

      resetProgress: () => {
        set({
          currentStage: 1,
          currentLesson: 1,
          completedLessons: [],
          favorites: [],
          practiceHistory: [],
          stats: initialStats,
        })
      },
    }),
    {
      name: 'guitar-map-user-storage',
    }
  )
)