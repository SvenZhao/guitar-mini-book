/**
 * StageCard 组件
 * 职责：展示学习阶段的卡片，包含阶段编号、标题、目标、里程碑
 * 依赖：react, src/types/music.ts
 */
import type { Stage } from '@/types/music'
import styles from './StageCard.module.css'

interface StageCardProps {
  stage: Stage
  /** 是否展示完整内容（默认只展示摘要） */
  expanded?: boolean
}

const COLOR_STYLES: Record<string, { bg: string; border: string; num: string; numBg: string }> = {
  blue: { bg: 'var(--blue-l)', border: 'var(--blue-m)', num: 'var(--blue)', numBg: 'rgba(26,95,168,0.12)' },
  purple: { bg: 'var(--purple-l)', border: 'var(--purple-m)', num: 'var(--purple)', numBg: 'rgba(74,66,176,0.12)' },
  teal: { bg: 'var(--teal-l)', border: 'var(--teal-m)', num: 'var(--teal)', numBg: 'rgba(13,107,82,0.12)' },
  amber: { bg: 'var(--amber-l)', border: 'var(--amber-m)', num: 'var(--amber)', numBg: 'rgba(122,72,8,0.12)' },
  green: { bg: 'var(--green-l)', border: 'var(--green-m)', num: 'var(--green)', numBg: 'rgba(50,92,16,0.12)' },
}

/**
 * StageCard 组件
 * 用于首页展示各阶段概览，或阶段页面顶部的阶段信息
 */
export function StageCard({ stage, expanded = false }: StageCardProps) {
  const c = COLOR_STYLES[stage.color]
  return (
    <div
      className={styles.card}
      style={{ background: c.bg, borderColor: c.border }}
    >
      <div className={styles.header}>
        <div
          className={styles.num}
          style={{ color: c.num, background: c.numBg }}
        >
          {stage.id}
        </div>
        <div>
          <div className={styles.title} style={{ color: c.num }}>
            {stage.title} · {stage.subtitle}
          </div>
          <div className={styles.goal}>{stage.goal}</div>
        </div>
      </div>

      {expanded && (
        <>
          <div className={styles.divider} />
          <div className={styles.principle}>{stage.principle}</div>
          <div className={styles.milestone}>
            <span className={styles.milestoneLabel}>过关标准</span>
            {stage.milestone}
          </div>
        </>
      )}
    </div>
  )
}
