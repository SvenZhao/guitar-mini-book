# 吉他地图 H5 - MVP 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建吉他地图 H5 的核心 MVP，包含指板图交互、三音阶段5课、音频播放、进度存储

**Architecture:**
- 单页应用（SPA），React + TypeScript
- 状态管理：Zustand（轻量、支持持久化）
- 样式：Tailwind CSS（移动端优先）
- 音频：Web Audio API（Tone.js 封装）
- 图形：SVG 指板图（Canvas 备选）
- 存储：LocalStorage（进度持久化）

**Tech Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Zustand + Tone.js + SVG

---

## 文件结构

```
guitar-map/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx                    # 入口
    ├── App.tsx                     # 根组件 + 路由
    ├── index.css                    # Tailwind 入口
    │
    ├── components/
    │   ├── Fretboard/
    │   │   └── Fretboard.tsx       # 指板图主组件
    │   │
    │   ├── Audio/
    │   │   └── AudioPlayer.tsx     # 音频播放器
    │   │
    │   ├── Lesson/
    │   │   ├── LessonCard.tsx      # 课程卡片
    │   │   └── StepIndicator.tsx   # 步骤指示器
    │   │
    │   ├── Progress/
    │   │   └── ProgressBar.tsx     # 进度条
    │   │
    │   └── Navigation/
    │       └── BottomNav.tsx        # 底部导航
    │
    ├── pages/
    │   ├── Home.tsx                # 首页
    │   ├── Practice.tsx            # 练习页
    │   ├── Course.tsx              # 课程列表
    │   └── Tools.tsx               # 指板工具
    │
    ├── stores/
    │   ├── userStore.ts            # 用户进度状态
    │   └── lessonStore.ts          # 课程数据状态
    │
    ├── hooks/
    │   └── useAudio.ts             # 音频播放 hook
    │
    ├── utils/
    │   ├── musicTheory.ts          # 乐理工具函数
    │   ├── pitchMapper.ts          # 音高映射表
    │   └── chordGenerator.ts       # 和弦生成器
    │
    └── data/
        └── lessons.ts              # 第一阶段5课数据
```

---

## 第一部分：项目初始化

### Task 1: 项目脚手架

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.js`
- Create: `index.html`
- Create: `src/index.css`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "guitar-map",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zustand": "^4.5.0",
    "tone": "^14.7.77"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "typescript": "^5.2.0",
    "vite": "^5.0.0"
  }
}
```

- [ ] **Step 2: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './'
})
```

- [ ] **Step 3: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: 创建 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

- [ ] **Step 5: 创建 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 6: 创建 tsconfig.node.json**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 7: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#1a1a2e" />
    <title>吉他地图</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 8: 创建 src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-primary: #6366f1;
  --color-secondary: #a855f7;
  --color-accent: #22d3ee;
  --color-bg: #0f0f23;
  --color-surface: #1a1a2e;
  --color-text: #e2e8f0;
  --color-muted: #64748b;
}

body {
  @apply bg-[var(--color-bg)] text-[var(--color-text)];
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  min-height: 100dvh;
}

#root {
  min-height: 100vh;
  min-height: 100dvh;
}
```

- [ ] **Step 9: 安装依赖**

Run: `cd /Users/sven/code/guitar && npm install`

Expected: 安装成功，生成 node_modules 和 package-lock.json

- [ ] **Step 10: 提交**

```bash
git init
git add package.json vite.config.ts tsconfig.json tailwind.config.js postcss.config.js index.html src/index.css
git commit -m "chore: 初始化项目脚手架"
```

---

### Task 2: 入口文件

**Files:**
- Create: `src/main.tsx`
- Create: `src/App.tsx`

- [ ] **Step 1: 创建 src/main.tsx**

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 2: 创建 src/App.tsx**

```typescript
import { useState } from 'react'
import Home from './pages/Home'
import Practice from './pages/Practice'
import Course from './pages/Course'
import Tools from './pages/Tools'
import BottomNav from './components/Navigation/BottomNav'

type Page = 'home' | 'practice' | 'course' | 'tools'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />
      case 'practice':
        return <Practice />
      case 'course':
        return <Course />
      case 'tools':
        return <Tools />
    }
  }

  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col pb-16">
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
      <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}

export default App
```

- [ ] **Step 3: 提交**

```bash
git add src/main.tsx src/App.tsx
git commit -m "feat: 创建入口文件和基础路由"
```

---

## 第二部分：核心工具函数

### Task 3: 乐理工具函数

**Files:**
- Create: `src/utils/musicTheory.ts`
- Create: `src/utils/pitchMapper.ts`
- Create: `src/utils/chordGenerator.ts`

- [ ] **Step 1: 创建 src/utils/musicTheory.ts**

```typescript
/**
 * 音乐理论工具函数
 * 核心：级数思维，Do-Re-Mi... 永远不变
 */

// 唱名到级数的映射
export const SOLFEGE_TO_DEGREE: Record<string, number> = {
  'Do': 1, 'Re': 2, 'Mi': 3, 'Fa': 4, 'Sol': 5, 'La': 6, 'Ti': 7,
  'do': 1, 're': 2, 'mi': 3, 'fa': 4, 'sol': 5, 'la': 6, 'ti': 7,
}

// 级数到唱名的映射
export const DEGREE_TO_SOLFEGE: Record<number, string> = {
  1: 'Do', 2: 'Re', 3: 'Mi', 4: 'Fa', 5: 'Sol', 6: 'La', 7: 'Ti',
}

// C大调音阶的音名（开放弦基准）
export const C_MAJOR_SCALE_PITCHES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 获取某调某级的音名
export function getPitchForDegree(key: string, degree: number): string {
  const keyIndex = C_MAJOR_SCALE_PITCHES.indexOf(key)
  if (keyIndex === -1) throw new Error(`Invalid key: ${key}`)
  const actualDegree = ((keyIndex + degree - 1) % 7)
  return C_MAJOR_SCALE_PITCHES[actualDegree]
}

// 判断一个音是否在某和弦内
export function isPitchInChord(pitch: string, chordRoot: string, chordType: 'major' | 'minor'): boolean {
  const rootIndex = C_MAJOR_SCALE_PITCHES.indexOf(chordRoot)
  const pitchIndex = C_MAJOR_SCALE_PITCHES.indexOf(pitch)

  if (rootIndex === -1 || pitchIndex === -1) return false

  const intervals = chordType === 'major'
    ? [0, 4, 7]  // 根音、大三度、纯五度
    : [0, 3, 7]   // 根音、小三度、纯五度

  const pitchInterval = (pitchIndex - rootIndex + 7) % 7
  return intervals.some(interval => interval % 7 === pitchInterval)
}

// 获取两个音之间的音程（半音数）
export function getSemitoneDistance(from: string, to: string): number {
  const PITCH_TO_SEMITONE: Record<string, number> = {
    'C': 0, 'C#': 1, 'Db': 1,
    'D': 2, 'D#': 3, 'Eb': 3,
    'E': 4, 'Fb': 4, 'E#': 5,
    'F': 5, 'F#': 6, 'Gb': 6,
    'G': 7, 'G#': 8, 'Ab': 8,
    'A': 9, 'A#': 10, 'Bb': 10,
    'B': 11, 'Cb': 11, 'B#': 0,
  }
  return (PITCH_TO_SEMITONE[to] - PITCH_TO_SEMITONE[from] + 12) % 12
}
```

- [ ] **Step 2: 创建 src/utils/pitchMapper.ts**

```typescript
/**
 * 音高映射表
 * 将吉他指板位置映射到音名/唱名/级数
 */

// 标准吉他调弦（从6弦到1弦）
export const STANDARD_TUNING = ['E', 'A', 'D', 'G', 'B', 'E']

// 吉他6根弦的音高（标准调弦，0品）
const STRING_PITCHES: Record<number, string> = {
  6: 'E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'E'
}

// 半音表（用于计算品位）
const SEMITONE_TABLE: Record<string, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4, 'F': 5,
  'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
}

const PITCH_FROM_SEMITONE: Record<number, string> = {
  0: 'C', 1: 'C#', 2: 'D', 3: 'Eb', 4: 'E', 5: 'F',
  6: 'F#', 7: 'G', 8: 'Ab', 9: 'A', 10: 'Bb', 11: 'B'
}

/**
 * 获取某根弦某品位的音名
 * @param stringNum 弦号（6-1）
 * @param fret 品位（0-24）
 * @returns 音名，如 'C', 'G#', 'Eb'
 */
export function getPitchAtPosition(stringNum: number, fret: number): string {
  const openPitch = STRING_PITCHES[stringNum]
  const openSemitone = SEMITONE_TABLE[openPitch]
  const targetSemitone = (openSemitone + fret) % 12
  return PITCH_FROM_SEMITONE[targetSemitone]
}

/**
 * 获取某根弦某品位对应的级数（基于C大调）
 * @param stringNum 弦号（6-1）
 * @param fret 品位（0-24）
 * @returns 级数（1-7）
 */
export function getDegreeAtPosition(stringNum: number, fret: number): number {
  const pitch = getPitchAtPosition(stringNum, fret)
  const C_MAJOR_DEGREES: Record<string, number> = {
    'C': 1, 'D': 2, 'E': 3, 'F': 4, 'G': 5, 'A': 6, 'B': 7
  }
  return C_MAJOR_DEGREES[pitch] || 1
}

/**
 * 获取某音在吉他指板上的所有位置
 * @param pitch 音名
 * @returns 位置数组，如 [{string: 6, fret: 8}, {string: 5, fret: 7}, ...]
 */
export function getAllPositionsForPitch(pitch: string): Array<{string: number, fret: number}> {
  const positions: Array<{string: number, fret: number}> = []

  for (let stringNum = 6; stringNum >= 1; stringNum--) {
    for (let fret = 0; fret <= 12; fret++) {
      if (getPitchAtPosition(stringNum, fret) === pitch) {
        positions.push({ string: stringNum, fret })
      }
    }
  }

  return positions
}

/**
 * 判断某位置是否是和弦音
 */
export function isChordTone(stringNum: number, fret: number, chordRoot: string, chordType: 'major' | 'minor'): boolean {
  const pitch = getPitchAtPosition(stringNum, fret)
  // C大调音级映射：音名 -> 级数(0-6)
  const C_MAJOR_DEGREES: Record<string, number> = {
    'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6
  }
  const rootIndex = C_MAJOR_DEGREES[chordRoot]
  const pitchIndex = C_MAJOR_DEGREES[pitch]

  if (rootIndex === undefined || pitchIndex === undefined) return false

  // 大三和弦音程：[0(根), 4(大3度), 7(纯5度)] 转为相对于根音的度数
  // 根=0, 大3度=2(第3音), 纯5度=4(第5音) - 用7音阶度数表示
  const intervals = chordType === 'major' ? [0, 2, 4] : [0, 3, 4] // major: 根-3-5, minor: 根-b3-5
  const pitchInterval = (pitchIndex - rootIndex + 7) % 7

  return intervals.includes(pitchInterval)
}
```

- [ ] **Step 3: 创建 src/utils/chordGenerator.ts**

```typescript
/**
 * 和弦生成器
 * 给定根音和类型，生成和弦内所有音
 */

export type ChordType = 'major' | 'minor' | 'sus2' | 'sus4' | 'dom7' | 'maj7' | 'min7'

// 和弦音程（半音）
const CHORD_INTERVALLS: Record<ChordType, number[]> = {
  'major': [0, 4, 7],
  'minor': [0, 3, 7],
  'sus2': [0, 2, 7],
  'sus4': [0, 5, 7],
  'dom7': [0, 4, 7, 10],
  'maj7': [0, 4, 7, 11],
  'min7': [0, 3, 7, 10],
}

// 音名到半音
const PITCH_TO_SEMITONE: Record<string, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4, 'F': 5,
  'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
}

const SEMITONE_TO_PITCH: Record<number, string> = {
  0: 'C', 1: 'C#', 2: 'D', 3: 'Eb', 4: 'E', 5: 'F',
  6: 'F#', 7: 'G', 8: 'Ab', 9: 'A', 10: 'Bb', 11: 'B'
}

/**
 * 获取和弦的所有组成音
 * @param root 根音，如 'C'
 * @param type 和弦类型
 * @returns 音名数组，如 ['C', 'E', 'G']
 */
export function getChordPitches(root: string, type: ChordType): string[] {
  const rootSemitone = PITCH_TO_SEMITONE[root]
  if (rootSemitone === undefined) return []

  const intervals = CHORD_INTERVALLS[type]
  return intervals.map(interval => {
    const semitone = (rootSemitone + interval) % 12
    return SEMITONE_TO_PITCH[semitone]
  })
}

/**
 * 获取和弦级数（基于C大调）
 * @param root 根音
 * @returns 级数（1-7）
 */
export function getChordDegree(root: string): number {
  const DEGREE_MAP: Record<string, number> = {
    'C': 1, 'D': 2, 'E': 3, 'F': 4, 'G': 5, 'A': 6, 'B': 7
  }
  return DEGREE_MAP[root] || 1
}

/**
 * 生成常见和弦进行的所有和弦
 * @param progression 和弦进行，如 [1, 4, 5, 1]
 * @param key 调，如 'C'
 * @returns 和弦数组
 */
export function generateChordProgression(
  progression: number[],
  key: string = 'C'
): Array<{root: string, type: ChordType, degree: number}> {
  const KEY_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  const CHORD_TYPES: Record<number, ChordType> = {
    1: 'major', 2: 'minor', 3: 'minor', 4: 'major', 5: 'major', 6: 'minor', 7: 'dim'
  }

  return progression.map(degree => {
    const keyIndex = KEY_NOTES.indexOf(key)
    const rootIndex = ((keyIndex + degree - 1) % 7)
    const root = KEY_NOTES[rootIndex]
    const chordType = CHORD_TYPES[degree] || 'major'
    return { root, type: chordType, degree }
  })
}
```

- [ ] **Step 4: 提交**

```bash
git add src/utils/musicTheory.ts src/utils/pitchMapper.ts src/utils/chordGenerator.ts
git commit -m "feat: 添加乐理工具函数"
```

---

## 第三部分：状态管理

### Task 4: Zustand Store

**Files:**
- Create: `src/stores/userStore.ts`
- Create: `src/stores/lessonStore.ts`

- [ ] **Step 1: 创建 src/stores/userStore.ts**

```typescript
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
        const newAccuracy = Math.round(
          (state.stats.accuracy * state.practiceHistory.length + accuracy) /
          (state.practiceHistory.length + 1)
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
```

- [ ] **Step 2: 创建 src/stores/lessonStore.ts**

```typescript
/**
 * 课程数据状态管理
 */
import { create } from 'zustand'
import { lessons, type Lesson } from '../data/lessons'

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
```

- [ ] **Step 3: 提交**

```bash
git add src/stores/userStore.ts src/stores/lessonStore.ts
git commit -m "feat: 添加 Zustand 状态管理"
```

---

## 第四部分：第一阶段课程数据

### Task 5: 课程数据

**Files:**
- Create: `src/data/lessons.ts`

- [ ] **Step 1: 创建 src/data/lessons.ts**

```typescript
/**
 * 第一阶段三音课程数据（L1-01 到 L1-05）
 * 三音 = Do-Mi-Sol（1-3-5）三和弦音
 */

export interface Lesson {
  id: string
  stage: number      // 阶段（1-4）
  lesson: number       // 课号（1-5）
  noteCount: number   // 音数（3/5/7）
  title: string       // 标题
  description: string // 描述
  notes: string[]     // 本课音符
  melody: number[]    // 旋律（级数）
  chords: number[]    // 和弦进行（级数）
  tempo: number       // 起始BPM
  steps: Step[]
}

export interface Step {
  type: 'listen' | 'find' | 'degree' | 'play' | 'transform'
  instruction: string
  targetNotes?: number[]    // 目标音符（级数）
  highlightPositions?: Array<{string: number, fret: number}>
  expectedAction?: string
}

export const lessons: Lesson[] = [
  // L1-01: 旋律练习 - Do-Mi-Sol 上下行
  {
    id: 'L1-01',
    stage: 1,
    lesson: 1,
    noteCount: 3,
    title: '三音旋律练习',
    description: 'Do-Mi-Sol 上下行，建立最基本的音程关系直觉',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1],
    chords: [1],
    tempo: 60,
    steps: [
      {
        type: 'listen',
        instruction: '听下面的旋律：Do → Mi → Sol → Mi → Do',
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Do 的所有位置（6根弦都找）',
        highlightPositions: [
          {string: 6, fret: 8}, {string: 5, fret: 7}, {string: 4, fret: 5},
          {string: 3, fret: 4}, {string: 2, fret: 3}, {string: 1, fret: 1}
        ],
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Mi 的所有位置',
        highlightPositions: [
          {string: 6, fret: 12}, {string: 5, fret: 10}, {string: 4, fret: 7},
          {string: 3, fret: 5}, {string: 2, fret: 0}
        ],
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Sol 的所有位置',
        highlightPositions: [
          {string: 5, fret: 12}, {string: 4, fret: 9}, {string: 3, fret: 7},
          {string: 2, fret: 5}, {string: 1, fret: 3}
        ],
      },
      {
        type: 'degree',
        instruction: '确认三个音的级数：Do=1级, Mi=3级, Sol=5级',
        targetNotes: [1, 3, 5],
      },
      {
        type: 'play',
        instruction: '用混合拨弦弹奏：拇指弹6弦Do，食指弹2弦Mi，中指弹1弦Sol',
      },
      {
        type: 'transform',
        instruction: '换把位弹同样的旋律，从6弦8品移到5弦7品开始',
      },
    ],
  },

  // L1-02: 纵向跨度练习
  {
    id: 'L1-02',
    stage: 1,
    lesson: 2,
    noteCount: 3,
    title: '纵向跨度练习',
    description: '练习旋律在高音和低音之间的跨度感知',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 5, 3, 5, 1],
    chords: [1],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '听旋律：Do → Sol → Mi → Sol → Do（跨八度跳动）',
      },
      {
        type: 'play',
        instruction: '高音Do在1弦1品，低音Do在6弦8品——记住这个八度关系',
      },
      {
        type: 'find',
        instruction: '弹高音Do时，同时找低音Sol（4弦9品）的位置',
      },
      {
        type: 'find',
        instruction: '弹低音Do时，同时找高音Mi（2弦0品）的位置',
      },
      {
        type: 'play',
        instruction: '完成练习：从低音Do(6弦8品)跳到高音Do(1弦1品)，再回到低音',
      },
    ],
  },

  // L1-03: 横向跨把位练习
  {
    id: 'L1-03',
    stage: 1,
    lesson: 3,
    noteCount: 3,
    title: '横向跨把位练习',
    description: '同一个音在不同把位切换，建立指板地图连通感',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 1, 3, 3, 5, 5, 1, 1],
    chords: [1],
    tempo: 50,
    steps: [
      {
        type: 'listen',
        instruction: '听旋律：Do Do Mi Mi Sol Sol Do Do（在相邻把位跑动）',
      },
      {
        type: 'play',
        instruction: '从6弦8品Do开始，逐弦向下移动到1弦1品Do',
      },
      {
        type: 'find',
        instruction: '找到Mi在6弦12品和3弦5品——练习在不同弦上弹同一音',
      },
      {
        type: 'transform',
        instruction: '用不同的把位弹同样的旋律：6弦8品 → 5弦7品 → 4弦5品',
      },
      {
        type: 'play',
        instruction: '完成：指板地图连通练习——任意位置开始能弹完整旋律',
      },
    ],
  },

  // L1-04: 综合和声练习
  {
    id: 'L1-04',
    stage: 1,
    lesson: 4,
    noteCount: 3,
    title: '综合和声练习',
    description: '在C大调1645和弦走向下弹奏旋律，整合旋律与和声',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1, 3, 2, 1],
    chords: [1, 6, 4, 5],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '听和弦走向：I → VI → IV → V（C → Am → F → G）',
      },
      {
        type: 'degree',
        instruction: '在1645进行中，Do是1级，Mi是3级，Sol是5级',
        targetNotes: [1, 3, 5],
      },
      {
        type: 'play',
        instruction: '弹C和弦(6弦8品Barre)时，弹旋律音Do(1弦1品)',
      },
      {
        type: 'play',
        instruction: '弹Am和弦时，Mi是和弦的3音——找到Am把位(5弦0品)',
      },
      {
        type: 'play',
        instruction: '弹F和弦时，Sol是和弦的5音——找到F把位(6弦1品Barre)',
      },
      {
        type: 'play',
        instruction: '弹G和弦时，Do是和弦的7音——找到G把位(6弦3品)',
      },
      {
        type: 'transform',
        instruction: '完成：在1645进行中弹完整旋律，旋律+和声整合',
      },
    ],
  },

  // L1-05: 转调练习
  {
    id: 'L1-05',
    stage: 1,
    lesson: 5,
    noteCount: 3,
    title: '转调练习',
    description: '把同一旋律迁移到G大调，验证地图迁移能力',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1],
    chords: [1, 4, 5, 1],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '同样的旋律，现在转到G大调：G → C → D → G',
      },
      {
        type: 'find',
        instruction: 'G大调的Do在6弦3品——记住这个位置',
      },
      {
        type: 'find',
        instruction: 'G大调的Mi在6弦7品，Sol在6弦10品',
      },
      {
        type: 'play',
        instruction: '在G大调把位弹：Do(G) → Mi(B) → Sol(D) → Mi(B) → Do(G)',
      },
      {
        type: 'transform',
        instruction: '自由探索：把同一旋律转到A大调或D大调',
      },
    ],
  },
]
```

- [ ] **Step 2: 提交**

```bash
git add src/data/lessons.ts
git commit -m "feat: 添加第一阶段5课课程数据"
```

---

## 第五部分：核心组件

### Task 6: 指板图组件

**Files:**
- Create: `src/components/Fretboard/Fretboard.tsx`

- [ ] **Step 1: 创建 src/components/Fretboard/Fretboard.tsx**

```typescript
import React, { useMemo } from 'react'

interface FretboardProps {
  /** 高亮位置 */
  highlightPositions?: Array<{string: number, fret: number}>
  /** 是否显示品位数字 */
  showFretNumbers?: boolean
  /** 是否显示弦名 */
  showStringNames?: boolean
  /** 点击回调 */
  onPositionClick?: (string: number, fret: number) => void
}

const NUM_STRINGS = 6
const NUM_FRETS = 15
// 标准调弦从6弦到1弦
const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'E']
// 品位标记点（双数品位在特定位置有标记）
const FRET_MARKERS = [3, 5, 7, 9, 12, 15]

export default function Fretboard({
  highlightPositions = [],
  showFretNumbers = true,
  showStringNames = true,
  onPositionClick,
}: FretboardProps) {
  // 按弦号分组高亮点
  const highlightsByString = useMemo(() => {
    const map: Record<number, number[]> = {}
    highlightPositions.forEach(p => {
      if (!map[p.string]) map[p.string] = []
      map[p.string].push(p.fret)
    })
    return map
  }, [highlightPositions])

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[500px]">
        {/* 弦名行 */}
        {showStringNames && (
          <div className="flex mb-1">
            <div className="w-6" />
            <div className="flex-1 flex">
              {STRING_NAMES.map((name, idx) => (
                <div
                  key={idx}
                  className="flex-1 text-center text-xs text-[var(--color-muted)] font-mono"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 指板 */}
        <div className="relative">
          {/* 6根弦 */}
          <div className="flex flex-col gap-2 py-2">
            {Array.from({ length: NUM_STRINGS }, (_, idx) => {
              const stringNum = NUM_STRINGS - idx // 6,5,4,3,2,1
              const stringFrets = highlightsByString[stringNum] || []
              return (
                <div key={stringNum} className="relative h-2">
                  {/* 弦线 - 6根弦 */}
                  <div
                    className={`absolute inset-y-1/2 left-0 right-0 rounded-full ${
                      stringNum === 1
                        ? 'h-[3px] bg-gradient-to-r from-zinc-300 via-white to-zinc-300 shadow-[0_0_4px_rgba(255,255,255,0.5)]'
                        : 'h-[2px] bg-gradient-to-r from-zinc-500 via-zinc-400 to-zinc-500'
                    }`}
                  />

                  {/* 高亮点 - 画在弦上 */}
                  {stringFrets.map(fret => {
                    // 计算位置：品丝宽度等分，+0.5偏移到品丝中央
                    const leftPercent = (fret / NUM_FRETS) * 100
                    return (
                      <div
                        key={fret}
                        className="absolute top-1/2 -translate-y-1/2 w-5 h-5 -ml-2.5 rounded-full bg-[var(--color-primary)] border-2 border-white shadow-lg cursor-pointer z-10 hover:bg-indigo-400 transition-colors"
                        style={{ left: `${leftPercent}%` }}
                        onClick={() => onPositionClick?.(stringNum, fret)}
                      />
                    )
                  })}
                </div>
              )
            })}
          </div>

          {/* 品丝 - 垂直线 */}
          <div className="absolute inset-0 flex pointer-events-none">
            {Array.from({ length: NUM_FRETS + 1 }, (_, fretIdx) => (
              <div
                key={fretIdx}
                className={`flex-1 ${fretIdx === 0 ? 'bg-zinc-600' : 'border-l border-zinc-600'}`}
              />
            ))}
          </div>

          {/* 品位标记点 */}
          <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none">
            {FRET_MARKERS.filter(f => f <= NUM_FRETS).map(fret => (
              <div
                key={fret}
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-zinc-600"
                style={{ left: `calc(${(fret - 0.5) / NUM_FRETS} * 100%)` }}
              />
            ))}
          </div>

          {/* 品数 */}
          {showFretNumbers && (
            <div className="flex mt-1">
              <div className="w-6" />
              <div className="flex-1 flex">
                {Array.from({ length: NUM_FRETS }, (_, fretIdx) => (
                  <div
                    key={fretIdx}
                    className="flex-1 text-center text-xs text-[var(--color-muted)]"
                  >
                    {fretIdx + 1}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/components/Fretboard/Fretboard.tsx
git commit -m "feat: 创建指板图组件"
```

---

### Task 7: 音频组件

**Files:**
- Create: `src/hooks/useAudio.ts`
- Create: `src/components/Audio/AudioPlayer.tsx`

- [ ] **Step 1: 创建 src/hooks/useAudio.ts**

```typescript
import { useCallback, useRef, useEffect } from 'react'
import * as Tone from 'tone'

/**
 * 音频播放 Hook
 * 使用 Tone.js 实现吉他音色播放
 */
export function useAudio() {
  const synthRef = useRef<Tone.PolySynth | null>(null)
  const isInitializedRef = useRef(false)

  // 吉他音色配置（使用合成器模拟）
  const initAudio = useCallback(async () => {
    if (isInitializedRef.current) return

    await Tone.start()

    // 创建多音色合成器模拟吉他
    synthRef.current = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.01,
        decay: 0.3,
        sustain: 0.4,
        release: 0.8,
      },
    }).toDestination()

    // 降低音量使其更柔和
    synthRef.current.volume.value = -8
    isInitializedRef.current = true
  }, [])

  // 播放单个音符
  const playNote = useCallback(async (pitch: string, duration: number = 0.5) => {
    await initAudio()
    if (synthRef.current) {
      synthRef.current.triggerAttackRelease(pitch, duration)
    }
  }, [initAudio])

  // 播放旋律（逐个音符）
  const playMelody = useCallback(async (
    notes: Array<{pitch: string, duration: number}>,
    onNote?: (index: number) => void
  ) => {
    await initAudio()
    if (!synthRef.current) return

    const now = Tone.now()
    notes.forEach((note, index) => {
      synthRef.current!.triggerAttackRelease(note.pitch, note.duration, now + index * 0.5)
      onNote?.(index)
    })
  }, [initAudio])

  // 停止所有声音
  const stopAll = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.releaseAll()
    }
  }, [])

  // 清理
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.dispose()
      }
    }
  }, [])

  return {
    initAudio,
    playNote,
    playMelody,
    stopAll,
  }
}
```

- [ ] **Step 2: 创建 src/components/Audio/AudioPlayer.tsx**

```typescript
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
```

- [ ] **Step 3: 提交**

```bash
git add src/hooks/useAudio.ts src/components/Audio/AudioPlayer.tsx
git commit -m "feat: 添加音频播放组件"
```

---

### Task 8: 导航和基础 UI 组件

**Files:**
- Create: `src/components/Navigation/BottomNav.tsx`
- Create: `src/components/Progress/ProgressBar.tsx`
- Create: `src/components/Lesson/LessonCard.tsx`

- [ ] **Step 1: 创建 src/components/Navigation/BottomNav.tsx**

```typescript
import React from 'react'

type Page = 'home' | 'practice' | 'course' | 'tools'

interface BottomNavProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

const NAV_ITEMS: Array<{id: Page, label: string, icon: React.ReactNode}> = [
  {
    id: 'home',
    label: '首页',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: 'practice',
    label: '练习',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
  },
  {
    id: 'course',
    label: '课程',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: 'tools',
    label: '工具',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

export default function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[var(--color-surface)] border-t border-zinc-700 z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              flex flex-col items-center justify-center w-16 h-14 rounded-lg transition-colors
              ${currentPage === item.id
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-muted)] hover:text-white'
              }
            `}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: 创建 src/components/Progress/ProgressBar.tsx**

```typescript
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
```

- [ ] **Step 3: 创建 src/components/Lesson/LessonCard.tsx**

```typescript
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
```

- [ ] **Step 4: 提交**

```bash
git add src/components/Navigation/BottomNav.tsx src/components/Progress/ProgressBar.tsx src/components/Lesson/LessonCard.tsx
git commit -m "feat: 添加导航和基础UI组件"
```

---

## 第六部分：页面组件

### Task 9: 首页

**Files:**
- Create: `src/pages/Home.tsx`

- [ ] **Step 1: 创建 src/pages/Home.tsx**

```typescript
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
  const overallProgress = (completedCount / totalLessons) * 100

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
```

- [ ] **Step 2: 提交**

```bash
git add src/pages/Home.tsx
git commit -m "feat: 创建首页"
```

---

### Task 10: 练习页

**Files:**
- Create: `src/pages/Practice.tsx`

- [ ] **Step 1: 创建 src/pages/Practice.tsx**

```typescript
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
```

- [ ] **Step 2: 创建 src/components/Lesson/StepIndicator.tsx**

```typescript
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
```

- [ ] **Step 3: 提交**

```bash
git add src/pages/Practice.tsx src/components/Lesson/StepIndicator.tsx
git commit -m "feat: 创建练习页"
```

---

### Task 11: 课程列表页

**Files:**
- Create: `src/pages/Course.tsx`

- [ ] **Step 1: 创建 src/pages/Course.tsx**

```typescript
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
        const stageCompleted = stageLessons.every(l =>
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
```

- [ ] **Step 2: 提交**

```bash
git add src/pages/Course.tsx
git commit -m "feat: 创建课程列表页"
```

---

### Task 12: 工具页

**Files:**
- Create: `src/pages/Tools.tsx`

- [ ] **Step 1: 创建 src/pages/Tools.tsx**

```typescript
import React, { useState } from 'react'
import Fretboard from '../components/Fretboard/Fretboard'
import { getAllPositionsForPitch } from '../utils/pitchMapper'
import { generateChordProgression } from '../utils/chordGenerator'

const KEY_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const SOLFEGE = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Ti']

export default function Tools() {
  const [selectedKey, setSelectedKey] = useState('C')
  const [selectedNote, setSelectedNote] = useState('Do')

  const highlightedPositions = getAllPositionsForPitch(
    KEY_NOTES[SOLFEGE.indexOf(selectedNote)]
  )

  const chordProgression = generateChordProgression([1, 4, 5, 1], selectedKey)

  return (
    <div className="p-4 space-y-6">
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold">指板工具</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">
          速查音阶与和弦
        </p>
      </div>

      {/* 音阶速查 */}
      <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-4">
        <h2 className="font-medium">音阶速查</h2>

        {/* 调选择 */}
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-muted)]">选择调性</label>
          <div className="flex flex-wrap gap-2">
            {KEY_NOTES.map(key => (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${selectedKey === key
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-zinc-700 text-[var(--color-muted)] hover:bg-zinc-600'
                  }
                `}
              >
                {key}大调
              </button>
            ))}
          </div>
        </div>

        {/* 音名选择 */}
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-muted)]">选择音名</label>
          <div className="flex flex-wrap gap-2">
            {SOLFEGE.map((note, index) => (
              <button
                key={note}
                onClick={() => setSelectedNote(note)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${selectedNote === note
                    ? 'bg-[var(--color-secondary)] text-white'
                    : 'bg-zinc-700 text-[var(--color-muted)] hover:bg-zinc-600'
                  }
                `}
              >
                {note} ({KEY_NOTES[index]})
              </button>
            ))}
          </div>
        </div>

        {/* 指板显示 */}
        <Fretboard
          highlightPositions={highlightedPositions}
          showFretNumbers={true}
          showStringNames={true}
        />

        <p className="text-sm text-[var(--color-muted)]">
          共找到 {highlightedPositions.length} 个位置
        </p>
      </div>

      {/* 和弦进行速查 */}
      <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-4">
        <h2 className="font-medium">和弦进行速查</h2>
        <p className="text-sm text-[var(--color-muted)]">
          {selectedKey}大调 I-IV-V-I 进行
        </p>

        <div className="grid grid-cols-4 gap-2">
          {chordProgression.map((chord, index) => (
            <div
              key={index}
              className="bg-zinc-700 rounded-lg p-3 text-center"
            >
              <div className="text-xs text-[var(--color-muted)]">
                {index === 0 && 'I'}
                {index === 1 && 'IV'}
                {index === 2 && 'V'}
                {index === 3 && 'I'}
              </div>
              <div className="font-mono font-bold">
                {chord.root}
              </div>
              <div className="text-xs text-[var(--color-muted)]">
                {chord.type === 'major' ? '' : 'm'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/pages/Tools.tsx
git commit -m "feat: 创建指板工具页"
```

---

## 第七部分：验证与构建

### Task 13: 本地验证

**Files:** (无文件变更)

- [ ] **Step 1: 启动开发服务器**

Run: `cd /Users/sven/code/guitar && npm run dev`
Expected: Vite 开发服务器启动在 http://localhost:5173

- [ ] **Step 2: 验证首页加载**

Expected: 页面显示"吉他地图"标题，底部导航正常工作

- [ ] **Step 3: 验证课程列表页**

Expected: 显示四个阶段，每个阶段显示5课

- [ ] **Step 4: 验证练习页**

Expected: 指板图正常显示，可以切换步骤

- [ ] **Step 5: 验证工具页**

Expected: 可以切换调性和音名，指板图高亮对应位置

- [ ] **Step 6: 验证 LocalStorage 持久化**

Expected: 刷新页面后进度保持

- [ ] **Step 7: 构建生产版本**

Run: `npm run build`
Expected: 生成 dist 目录，包含优化后的静态文件

- [ ] **Step 8: 提交**

```bash
git add -A
git commit -m "feat: 完成MVP所有功能"
```

---

## 里程碑总结

```
Phase 1 MVP 完成清单：

✅ 项目脚手架（Vite + React + TypeScript + Tailwind）
✅ 入口文件与路由
✅ 乐理工具函数（musicTheory, pitchMapper, chordGenerator）
✅ Zustand 状态管理（userStore, lessonStore）
✅ 第一阶段5课课程数据（L1-01 到 L1-05）
✅ 指板图组件（Fretboard）
✅ 音频播放组件（useAudio + AudioPlayer）
✅ 导航和基础UI组件（BottomNav, ProgressBar, LessonCard）
✅ 首页（Home）
✅ 练习页（Practice）
✅ 课程列表页（Course）
✅ 指板工具页（Tools）
✅ 本地验证与构建
```

---

## 执行选项

**Plan complete and saved to `docs/superpowers/plans/2026-03-20-guitar-map-mvp.md`. Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**
