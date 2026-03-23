/**
 * GoalBox 组件
 * 职责：展示阶段目标/里程碑的标签框
 * 依赖：react
 */
import type { ReactNode } from 'react'
import styles from './GoalBox.module.css'

interface GoalBoxProps {
  /** 标签文字，如"目标"、"终点"、"里程碑" */
  label: string
  /** 内容 */
  children: ReactNode
  /** 颜色主题 */
  color?: 'blue' | 'purple' | 'teal' | 'amber' | 'green' | 'coral'
}

const COLOR_STYLES: Record<string, { bg: string; border: string; labelBg: string; text: string }> = {
  blue: { bg: 'var(--blue-l)', border: 'var(--blue-m)', labelBg: 'var(--blue)', text: 'var(--blue)' },
  purple: { bg: 'var(--purple-l)', border: 'var(--purple-m)', labelBg: 'var(--purple)', text: 'var(--purple)' },
  teal: { bg: 'var(--teal-l)', border: 'var(--teal-m)', labelBg: 'var(--teal)', text: 'var(--teal)' },
  amber: { bg: 'var(--amber-l)', border: 'var(--amber-m)', labelBg: 'var(--amber)', text: 'var(--amber)' },
  green: { bg: 'var(--green-l)', border: 'var(--green-m)', labelBg: 'var(--green)', text: 'var(--green)' },
  coral: { bg: 'var(--coral-l)', border: 'var(--coral)', labelBg: 'var(--coral)', text: 'var(--coral)' },
}

/**
 * GoalBox 组件
 * 带彩色标签的目标/里程碑展示框
 */
export function GoalBox({ label, children, color = 'green' }: GoalBoxProps) {
  const c = COLOR_STYLES[color]
  return (
    <div
      className={styles.box}
      style={{ background: c.bg, borderColor: c.border }}
    >
      <span
        className={styles.label}
        style={{ background: c.labelBg }}
      >
        {label}
      </span>
      <p className={styles.content} style={{ color: c.text }}>
        {children}
      </p>
    </div>
  )
}
