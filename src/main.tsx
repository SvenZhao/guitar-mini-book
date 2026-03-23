/**
 * main.tsx — 应用入口
 * 职责：挂载 React 应用到 DOM
 * 依赖：react, react-dom, App
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('找不到 #root 元素，请检查 index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
