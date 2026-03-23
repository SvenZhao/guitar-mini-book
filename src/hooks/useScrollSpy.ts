/**
 * useScrollSpy Hook
 * 职责：监听页面滚动，返回当前可见的 section ID，用于导航高亮
 * 依赖：react
 */
import { useState, useEffect, useRef } from 'react'

/**
 * useScrollSpy Hook
 * 使用 IntersectionObserver 监听多个 section 的可见性
 * @param sectionIds - 要监听的 section ID 数组
 * @param threshold - 触发阈值（0-1），默认 0.3
 * @returns 当前高亮的 section ID
 */
export function useScrollSpy(sectionIds: string[], threshold = 0.3): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (sectionIds.length === 0) return

    // 清理旧的 observer
    observerRef.current?.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // 找到第一个正在可见的 section
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id)
        }
      },
      {
        threshold,
        rootMargin: '-10% 0px -60% 0px',
      }
    )

    // 观察所有 section
    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observerRef.current?.observe(element)
      }
    })

    return () => {
      observerRef.current?.disconnect()
    }
  }, [sectionIds, threshold])

  return activeId
}

/**
 * useActiveNavItem Hook
 * 基于当前路由路径，返回激活的导航项 ID
 * @param pathname - 当前路由路径
 * @returns 激活的导航项 ID
 */
export function useActiveNavItem(pathname: string): string {
  if (pathname === '/' || pathname === '/principle') return 'principle'
  const stageMatch = pathname.match(/\/stage\/(\d+)/)
  if (stageMatch) return `stage${stageMatch[1]}`
  if (pathname === '/practice-plan') return 'practice-plan'
  if (pathname === '/quick-ref') return 'quick-ref'
  return 'principle'
}
