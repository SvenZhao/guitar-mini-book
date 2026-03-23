/**
 * PrincipleBlock 组件
 * 职责：展示核心原则/重要提示的高亮块（紫色背景）
 * 依赖：react
 */
import type { ReactNode } from 'react'
import styles from './PrincipleBlock.module.css'

interface PrincipleBlockProps {
  /** 标题 */
  title: string
  /** 内容（支持 ReactNode） */
  children: ReactNode
  /** 颜色主题，默认 purple */
  color?: 'purple' | 'blue' | 'teal' | 'amber' | 'green' | 'coral'
}

/** 颜色映射 */
const COLOR_STYLES: Record<string, { bg: string; border: string; title: string; text: string }> = {
  purple: { bg: 'var(--purple-l)', border: 'var(--purple-m)', title: 'var(--purple)', text: 'var(--purple)' },
  blue: { bg: 'var(--blue-l)', border: 'var(--blue-m)', title: 'var(--blue)', text: 'var(--blue)' },
  teal: { bg: 'var(--teal-l)', border: 'var(--teal-m)', title: 'var(--teal)', text: 'var(--teal)' },
  amber: { bg: 'var(--amber-l)', border: 'var(--amber-m)', title: 'var(--amber)', text: 'var(--amber)' },
  green: { bg: 'var(--green-l)', border: 'var(--green-m)', title: 'var(--green)', text: 'var(--green)' },
  coral: { bg: 'var(--coral-l)', border: 'var(--coral)', title: 'var(--coral)', text: 'var(--coral)' },
}

/**
 * PrincipleBlock 组件
 * 用于展示核心原则、重要提示等内容
 */
export function PrincipleBlock({ title, children, color = 'purple' }: PrincipleBlockProps) {
  const c = COLOR_STYLES[color]
  return (
    <div
      className={styles.block}
      style={{ background: c.bg, borderColor: c.border }}
    >
      <div className={styles.title} style={{ color: c.title }}>
        {title}
      </div>
      <div className={styles.content} style={{ color: c.text }}>
        {children}
      </div>
    </div>
  )
}
