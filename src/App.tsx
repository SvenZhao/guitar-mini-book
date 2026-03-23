/**
 * App.tsx — 应用根组件
 * 职责：配置 MantineProvider、BrowserRouter、路由表
 * 依赖：react-router-dom, @mantine/core, Layout, 各页面组件
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MantineProvider, createTheme } from '@mantine/core'
import '@mantine/core/styles.css'

import { Layout } from '@/components/layout/Layout'
import { Principle } from '@/pages/Principle'
import { Stage1 } from '@/pages/Stage1'
import { Stage2 } from '@/pages/Stage2'
import { Stage3 } from '@/pages/Stage3'
import { Stage4 } from '@/pages/Stage4'
import { Stage5 } from '@/pages/Stage5'
import { Stage6 } from '@/pages/Stage6'
import { Stage7 } from '@/pages/Stage7'
import { PracticePlan } from '@/pages/PracticePlan'
import { QuickRef } from '@/pages/QuickRef'

/**
 * Mantine 主题配置
 * 使用项目自定义 CSS 变量，Mantine 仅用于 Drawer、UnstyledButton 等组件
 */
const theme = createTheme({
  fontFamily: 'Noto Sans SC, sans-serif',
  headings: {
    fontFamily: 'Noto Serif SC, serif',
  },
  primaryColor: 'blue',
  colors: {
    blue: [
      '#e8f0fb',
      '#c5d8f5',
      '#9dbfee',
      '#74a5e7',
      '#4d8de0',
      '#2d77d9',
      '#1a5fa8',
      '#154d88',
      '#103b68',
      '#0b2948',
    ],
  },
})

/**
 * App 根组件
 * 路由结构：
 * / → Principle（核心原则）
 * /stage/1-5 → Stage1-5
 * /practice-plan → PracticePlan
 * /quick-ref → QuickRef
 */
export function App() {
  return (
    <MantineProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Principle />} />
            <Route path="principle" element={<Principle />} />
            <Route path="stage/1" element={<Stage1 />} />
            <Route path="stage/2" element={<Stage2 />} />
            <Route path="stage/3" element={<Stage3 />} />
            <Route path="stage/4" element={<Stage4 />} />
            <Route path="stage/5" element={<Stage5 />} />
            <Route path="stage/6" element={<Stage6 />} />
            <Route path="stage/7" element={<Stage7 />} />
            <Route path="practice-plan" element={<PracticePlan />} />
            <Route path="quick-ref" element={<QuickRef />} />
            {/* 兜底重定向 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MantineProvider>
  )
}
