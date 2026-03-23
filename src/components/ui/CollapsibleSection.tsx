/**
 * CollapsibleSection 组件
 * 职责：可折叠的内容区块，支持点击展开/收起
 * 依赖：react
 */
import { useState } from 'react'
import type { ReactNode } from 'react'
import styles from './CollapsibleSection.module.css'

interface CollapsibleSectionProps {
  /** 标题 */
  title: string
  /** 副标题 */
  subtitle?: string
  /** 折叠内容 */
  children: ReactNode
  /** 默认是否展开 */
  defaultOpen?: boolean
  /** 标题颜色 */
  titleColor?: string
}

/**
 * CollapsibleSection 组件
 * 点击标题展开/收起内容，带平滑动画
 */
export function CollapsibleSection({
  title,
  subtitle,
  children,
  defaultOpen = false,
  titleColor,
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={styles.collapsible}>
      <button
        className={`${styles.header} ${isOpen ? styles.headerOpen : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div>
          <div className={styles.title} style={titleColor ? { color: titleColor } : {}}>
            {title}
          </div>
          {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        </div>
        <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className={styles.body}>
          {children}
        </div>
      )}
    </div>
  )
}
