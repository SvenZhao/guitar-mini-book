/**
 * Sidebar 组件（桌面端）
 * 职责：左侧固定导航栏，展示章节列表，高亮当前页面
 * 依赖：react-router-dom, src/data/stages.ts, src/hooks/useScrollSpy.ts
 */
import { NavLink, useLocation } from 'react-router-dom'
import { useActiveNavItem } from '@/hooks/useScrollSpy'
import { NAV_ITEMS } from '@/data/stages'
import styles from './Sidebar.module.css'

/** 颜色映射：阶段颜色 → CSS 变量 */
const COLOR_MAP: Record<string, string> = {
  blue: 'var(--blue)',
  purple: 'var(--purple)',
  teal: 'var(--teal)',
  amber: 'var(--amber)',
  green: 'var(--green)',
}

const COLOR_BG_MAP: Record<string, string> = {
  blue: 'rgba(26,95,168,0.15)',
  purple: 'rgba(74,66,176,0.15)',
  teal: 'rgba(13,107,82,0.15)',
  amber: 'rgba(122,72,8,0.15)',
  green: 'rgba(50,92,16,0.15)',
}

/**
 * Sidebar 组件
 * 桌面端左侧固定导航，宽度 240px，深色背景
 */
export function Sidebar() {
  const location = useLocation()
  const activeId = useActiveNavItem(location.pathname)

  return (
    <nav className={styles.sidebar}>
      {/* Logo 区域 */}
      <div className={styles.logo}>
        <div className={styles.logoTitle}>吉他自由之路</div>
        <div className={styles.logoSub}>以音阶为核心的完整体系</div>
      </div>

      {/* 导航列表 */}
      <div className={styles.navList}>
        {NAV_ITEMS.map((group) => (
          <div key={group.section}>
            <div className={styles.navSection}>{group.section}</div>
            {group.items.map((item) => {
              const isActive = activeId === item.id
              const color = 'color' in item ? item.color : undefined
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={styles.navItem}
                  style={isActive ? { borderLeftColor: '#fff', color: '#fff', background: 'rgba(255,255,255,0.08)' } : {}}
                >
                  <span
                    className={styles.navNum}
                    style={
                      color
                        ? { background: COLOR_BG_MAP[color], color: COLOR_MAP[color] }
                        : { background: 'rgba(255,255,255,0.1)' }
                    }
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        ))}
      </div>

      {/* 底部提示 */}
      <div className={styles.footer}>
        每天20分钟出声音
        <br />
        比每天2小时手指操有效
      </div>
    </nav>
  )
}
