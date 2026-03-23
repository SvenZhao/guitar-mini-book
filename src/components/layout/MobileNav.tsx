/**
 * MobileNav 组件（移动端）
 * 职责：移动端顶部 sticky 导航栏，汉堡菜单展开章节列表
 * 依赖：react-router-dom, @mantine/core, src/data/stages.ts
 */
import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Drawer, UnstyledButton } from '@mantine/core'
import { useActiveNavItem } from '@/hooks/useScrollSpy'
import { NAV_ITEMS } from '@/data/stages'
import styles from './MobileNav.module.css'

/**
 * MobileNav 组件
 * 顶部固定导航栏 + 抽屉式菜单
 */
export function MobileNav() {
  const [opened, setOpened] = useState(false)
  const location = useLocation()
  const activeId = useActiveNavItem(location.pathname)

  return (
    <>
      {/* 顶部导航栏 */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.headerTitle}>
            吉他自由之路
          </NavLink>
          <UnstyledButton
            className={styles.menuButton}
            onClick={() => setOpened(true)}
            aria-label="打开导航菜单"
          >
            <HamburgerIcon />
          </UnstyledButton>
        </div>
      </header>

      {/* 抽屉式导航菜单 */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        title={
          <div className={styles.drawerTitle}>
            <span className={styles.drawerTitleText}>吉他自由之路</span>
            <span className={styles.drawerTitleSub}>以音阶为核心的完整体系</span>
          </div>
        }
        position="left"
        size={280}
        styles={{
          header: { background: 'var(--ink)', borderBottom: '1px solid rgba(255,255,255,0.1)' },
          body: { background: 'var(--ink)', padding: 0 },
          close: { color: 'rgba(255,255,255,0.6)' },
        }}
      >
        <nav className={styles.drawerNav}>
          {NAV_ITEMS.map((group) => (
            <div key={group.section}>
              <div className={styles.navSection}>{group.section}</div>
              {group.items.map((item) => {
                const isActive = activeId === item.id
                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={styles.navItem}
                    style={isActive ? { borderLeftColor: '#fff', color: '#fff', background: 'rgba(255,255,255,0.08)' } : {}}
                    onClick={() => setOpened(false)}
                  >
                    <span className={styles.navNum}>{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </div>
          ))}
          <div className={styles.drawerFooter}>
            每天20分钟出声音
            <br />
            比每天2小时手指操有效
          </div>
        </nav>
      </Drawer>
    </>
  )
}

/** 汉堡菜单图标 */
function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect y="3" width="20" height="2" rx="1" fill="currentColor" />
      <rect y="9" width="20" height="2" rx="1" fill="currentColor" />
      <rect y="15" width="20" height="2" rx="1" fill="currentColor" />
    </svg>
  )
}
