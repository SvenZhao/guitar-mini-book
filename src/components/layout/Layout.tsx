/**
 * Layout 组件
 * 职责：整体页面布局容器，响应式切换桌面侧边栏和移动端顶部导航
 * 依赖：@mantine/hooks, Sidebar, MobileNav
 */
import { Outlet } from 'react-router-dom'
import { useMediaQuery } from '@mantine/hooks'
import { Sidebar } from './Sidebar'
import { MobileNav } from './MobileNav'
import styles from './Layout.module.css'

/**
 * Layout 组件
 * - 桌面端（≥768px）：左侧固定 Sidebar + 右侧内容区
 * - 移动端（<768px）：顶部 MobileNav + 全宽内容区
 */
export function Layout() {
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <div className={styles.layout}>
      {/* 桌面端侧边栏 */}
      {!isMobile && <Sidebar />}

      {/* 主内容区 */}
      <div className={styles.main}>
        {/* 移动端顶部导航 */}
        {isMobile && <MobileNav />}

        {/* 页面内容（由路由注入）*/}
        <Outlet />
      </div>
    </div>
  )
}
