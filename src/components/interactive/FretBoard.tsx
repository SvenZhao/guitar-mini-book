/**
 * FretBoard 组件
 * 职责：交互式吉他指板图，支持点击品格播放音频、高亮音阶/和弦音符
 * 依赖：react, src/data/scales.ts, src/utils/musicTheory.ts, src/hooks/useAudio.ts
 */
import { useState } from 'react'
import { C_MAJOR_FRETBOARD } from '@/data/scales'
import { useAudio } from '@/hooks/useAudio'
import type { NoteName, DegreeLabel } from '@/types/music'
import styles from './FretBoard.module.css'

/** 高亮模式 */
export type HighlightMode = 'none' | 'scale' | 'pentatonic' | 'chord'

interface FretBoardProps {
  /** 高亮模式 */
  highlightMode?: HighlightMode
  /** 高亮的音符集合（和弦模式时使用）*/
  highlightNotes?: NoteName[]
  /** 显示的品位范围 */
  fretRange?: [number, number]
  /** 是否显示品位标记 */
  showFretMarkers?: boolean
  /** 是否可点击播放 */
  playable?: boolean
}

/** 品位标记点（吉他标准标记位置）*/
const FRET_MARKERS = [3, 5, 7, 9, 12]
const DOUBLE_MARKERS = [12]

/** 弦名（从6弦到1弦）*/
const STRING_NAMES = ['6E', '5A', '4D', '3G', '2B', '1E']

/** 级数对应颜色 */
const DEGREE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  '1': { bg: 'var(--blue)', text: '#fff', border: 'var(--blue)' },
  '2': { bg: 'var(--purple)', text: '#fff', border: 'var(--purple)' },
  '3': { bg: 'var(--teal)', text: '#fff', border: 'var(--teal)' },
  '4': { bg: 'var(--amber)', text: '#fff', border: 'var(--amber)' },
  '5': { bg: 'var(--blue-m)', text: '#fff', border: 'var(--blue-m)' },
  '6': { bg: 'var(--purple-m)', text: '#fff', border: 'var(--purple-m)' },
  '7': { bg: 'var(--coral)', text: '#fff', border: 'var(--coral)' },
}

/**
 * FretBoard 组件
 * 渲染 6 弦 × (fretRange[1]+1) 品的交互式指板
 */
export function FretBoard({
  highlightMode = 'pentatonic',
  highlightNotes,
  fretRange = [0, 12],
  showFretMarkers = true,
  playable = true,
}: FretBoardProps) {
  const { playFretPosition } = useAudio()
  const [activeCell, setActiveCell] = useState<{ string: number; fret: number } | null>(null)

  const [minFret, maxFret] = fretRange
  const frets = Array.from({ length: maxFret - minFret + 1 }, (_, i) => i + minFret)

  /**
   * 判断某个位置是否应该高亮
   */
  function shouldHighlight(stringIndex: number, fret: number): boolean {
    const cellData = C_MAJOR_FRETBOARD[stringIndex][fret]
    if (!cellData) return false

    if (highlightMode === 'chord' && highlightNotes) {
      return highlightNotes.includes(cellData.note)
    }
    if (highlightMode === 'pentatonic') {
      return cellData.isPentatonic
    }
    if (highlightMode === 'scale') {
      return cellData.degree !== null
    }
    return false
  }

  /**
   * 获取高亮样式
   */
  function getHighlightStyle(stringIndex: number, fret: number): React.CSSProperties {
    const cellData = C_MAJOR_FRETBOARD[stringIndex][fret]
    if (!cellData?.degree) return {}
    const colors = DEGREE_COLORS[cellData.degree]
    if (!colors) return {}
    return { background: colors.bg, color: colors.text, borderColor: colors.border }
  }

  /**
   * 处理品格点击
   */
  async function handleCellClick(stringIndex: number, fret: number) {
    if (!playable) return
    setActiveCell({ string: stringIndex, fret })
    await playFretPosition(stringIndex, fret)
    setTimeout(() => setActiveCell(null), 600)
  }

  /**
   * 获取品格上的显示内容
   */
  function getCellContent(stringIndex: number, fret: number): { degree: DegreeLabel | null; note: NoteName } | null {
    if (fret > 12) return null
    const cellData = C_MAJOR_FRETBOARD[stringIndex][fret]
    return cellData ? { degree: cellData.degree, note: cellData.note } : null
  }

  return (
    <div className={styles.wrapper}>
      {/* 品位标签行 */}
      <div className={styles.fretLabelRow}>
        <div className={styles.stringLabel} />
        {frets.map((fret) => (
          <div key={fret} className={styles.fretLabel}>
            {fret === 0 ? 'Open' : fret}
          </div>
        ))}
      </div>

      {/* 指板主体 */}
      <div className={styles.fretboard}>
        {STRING_NAMES.map((stringName, stringIndex) => (
          <div key={stringIndex} className={styles.stringRow}>
            {/* 弦名 */}
            <div className={styles.stringLabel}>{stringName}</div>

            {/* 琴枕 */}
            {minFret === 0 && <div className={styles.nut} />}

            {/* 品格 */}
            {frets.map((fret) => {
              const isHighlighted = shouldHighlight(stringIndex, fret)
              const isActive = activeCell?.string === stringIndex && activeCell?.fret === fret
              const content = getCellContent(stringIndex, fret)
              const highlightStyle = isHighlighted ? getHighlightStyle(stringIndex, fret) : {}

              return (
                <div
                  key={fret}
                  className={`${styles.fretCell} ${fret === 0 ? styles.openCell : ''}`}
                  onClick={() => handleCellClick(stringIndex, fret)}
                  title={content ? `${content.note}${content.degree ? ` (${content.degree}级)` : ''}` : ''}
                >
                  {/* 弦线 */}
                  <div className={styles.stringLine} />

                  {/* 音符点 */}
                  {(isHighlighted || isActive) && content && (
                    <div
                      className={`${styles.dot} ${isActive ? styles.dotActive : ''} ${playable ? styles.dotPlayable : ''}`}
                      style={highlightStyle}
                    >
                      {content.degree ?? content.note}
                    </div>
                  )}

                  {/* 未高亮但可点击的空白点 */}
                  {!isHighlighted && !isActive && playable && (
                    <div className={styles.emptyDot} />
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* 品位标记点 */}
      {showFretMarkers && (
        <div className={styles.markerRow}>
          <div className={styles.stringLabel} />
          {frets.map((fret) => (
            <div key={fret} className={styles.markerCell}>
              {FRET_MARKERS.includes(fret) && (
                <div className={`${styles.marker} ${DOUBLE_MARKERS.includes(fret) ? styles.markerDouble : ''}`} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* 图例 */}
      {highlightMode !== 'none' && (
        <div className={styles.legend}>
          {Object.entries(DEGREE_COLORS).map(([degree, colors]) => (
            <div key={degree} className={styles.legendItem}>
              <div
                className={styles.legendDot}
                style={{ background: colors.bg }}
              />
              <span>{degree}级</span>
            </div>
          ))}
          {playable && (
            <div className={styles.legendHint}>点击任意位置播放音符</div>
          )}
        </div>
      )}
    </div>
  )
}
