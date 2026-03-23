/**
 * ScaleGrid 组件
 * 职责：展示 C 调音阶的 7 个音，每个音显示级数、音名、功能描述
 * 依赖：react
 */
import styles from './ScaleGrid.module.css'

interface ScaleNote {
  degree: string
  name: string
  desc: string
  color: string
  bgColor: string
  borderColor: string
}

/** C 调自然大调音阶数据 */
const C_MAJOR_NOTES: ScaleNote[] = [
  { degree: '1', name: 'C', desc: '主音·最稳', color: 'var(--blue)', bgColor: 'var(--blue-l)', borderColor: 'var(--blue-m)' },
  { degree: '2', name: 'D', desc: '上主音', color: 'var(--purple)', bgColor: 'var(--purple-l)', borderColor: 'var(--purple-m)' },
  { degree: '3', name: 'E', desc: '中音', color: 'var(--teal)', bgColor: 'var(--teal-l)', borderColor: 'var(--teal-m)' },
  { degree: '4', name: 'F', desc: '下属音', color: 'var(--amber)', bgColor: 'var(--amber-l)', borderColor: 'var(--amber-m)' },
  { degree: '5', name: 'G', desc: '属音·张力', color: 'var(--blue)', bgColor: 'var(--blue-l)', borderColor: 'var(--blue-m)' },
  { degree: '6', name: 'A', desc: '关系小调', color: 'var(--purple)', bgColor: 'var(--purple-l)', borderColor: 'var(--purple-m)' },
  { degree: '7', name: 'B', desc: '导音·最强张力', color: 'var(--coral)', bgColor: 'var(--coral-l)', borderColor: 'var(--coral)' },
]

/**
 * ScaleGrid 组件
 * 7格网格展示 C 调音阶，颜色区分功能
 */
export function ScaleGrid() {
  return (
    <div className={styles.grid}>
      {C_MAJOR_NOTES.map((note) => (
        <div
          key={note.degree}
          className={styles.note}
          style={{ background: note.bgColor, borderColor: note.borderColor }}
        >
          <div className={styles.degree} style={{ color: note.color }}>
            {note.degree}
          </div>
          <div className={styles.name} style={{ color: note.color }}>
            {note.name}
          </div>
          <div className={styles.desc}>{note.desc}</div>
        </div>
      ))}
    </div>
  )
}
