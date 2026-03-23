/**
 * QuickRef 页面 — 快速参考表
 * 职责：弹琴时随时查阅的速查表，含和弦内音、换调、加花速查、借用和弦、调式色彩、多调1645
 * 依赖：UI组件、数据层
 */
import { ChordPlayer } from '@/components/interactive/ChordPlayer'
import { CHORD_QUICK_REF, KEY_TRANSPOSITIONS } from '@/data/chords'
import { ORNAMENTS, BORROWED_CHORDS, MODE_APPLICATIONS } from '@/data/stages'
import { MULTI_KEY_TABLE } from '@/data/practiceData'
import styles from './Page.module.css'

/**
 * QuickRef 页面
 * 快速参考：和弦内音速查 + 换调速查 + 加花速查
 */
export function QuickRef() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="quick-ref">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--amber-l)', color: 'var(--amber)' }}>▸</div>
            <div>
              <h2 className={styles.sectionTitle}>快速参考</h2>
              <div className={styles.sectionSub}>弹琴时随时查阅</div>
            </div>
          </div>

          {/* 1645 和弦内音速查 */}
          <h3 className={styles.h3}>1645 和弦内音 + 连接速查</h3>
          <p className={styles.p}>点击和弦卡片可以播放音频，帮助建立听觉记忆。</p>

          <ChordPlayer chordNames={['C', 'Am', 'F', 'G', 'Dm']} showFunction={true} />

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>和弦</th>
                  <th>内音（级数）</th>
                  <th>旋律最稳落点</th>
                  <th>下一和弦连接音</th>
                </tr>
              </thead>
              <tbody>
                {CHORD_QUICK_REF.map((ref) => (
                  <tr key={ref.chord}>
                    <td><strong>{ref.chord}（{ref.roman}）</strong></td>
                    <td>
                      {ref.innerNotes.map((note, i) => (
                        <span
                          key={i}
                          className={styles.pill}
                          style={{
                            background: note === '1' || note === '5' ? 'var(--blue-l)' :
                              note === '6' || note === '2' ? 'var(--purple-l)' :
                              note === '3' ? 'var(--teal-l)' :
                              note === '4' ? 'var(--amber-l)' : 'var(--coral-l)',
                            color: note === '1' || note === '5' ? 'var(--blue)' :
                              note === '6' || note === '2' ? 'var(--purple)' :
                              note === '3' ? 'var(--teal)' :
                              note === '4' ? 'var(--amber)' : 'var(--coral)',
                          }}
                        >
                          {note}
                        </span>
                      ))}
                    </td>
                    <td>{ref.stableLanding}</td>
                    <td style={{ fontSize: '12px' }}>{ref.nextChordLink}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 换调速查 */}
          <h3 className={styles.h3}>换调速查：C调练通了，其他调怎么用</h3>

          <div className={styles.block}>
            <div className={styles.blockTitle}>换调只需要做一件事：平移根音</div>
            <p className={styles.blockText}>
              所有音程关系不变，只是整张地图往左或往右移动。比如G调：把C调所有级数的位置整体右移5品（或左移7品），
              就是G调地图。五声音阶形状、加花方法、251进行——全部一样，位置变了而已。
            </p>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>调</th>
                  <th>1级</th>
                  <th>1级在A弦的品位</th>
                  <th>1645（音名）</th>
                </tr>
              </thead>
              <tbody>
                {KEY_TRANSPOSITIONS.map((kt) => (
                  <tr key={kt.key}>
                    <td>{kt.key}</td>
                    <td className={styles.tdMono}>{kt.root}</td>
                    <td>{kt.aStringFret}</td>
                    <td className={styles.tdMono}>{kt.progression}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 加花速查 */}
          <h3 className={styles.h3}>加花速查：最常用的5个动作</h3>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>动作名</th>
                  <th>张力音</th>
                  <th>目标音</th>
                  <th>用在哪里</th>
                </tr>
              </thead>
              <tbody>
                {ORNAMENTS.map((o, i) => (
                  <tr key={i}>
                    <td><strong>{o.name}</strong></td>
                    <td className={styles.tdMono}>{o.tensionDegree}级 {o.tensionNote}</td>
                    <td className={styles.tdMono}>→ {o.targetDegree}级 {o.targetNote}</td>
                    <td>{o.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 借用和弦速查 */}
          <h3 className={styles.h3}>借用和弦速查（阶段7）</h3>
          <p className={styles.p}>来自 C 小调，用在 C 大调进行里制造色彩变化。</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>和弦</th>
                  <th>级数</th>
                  <th>来源</th>
                  <th>听感效果</th>
                  <th>典型用法</th>
                </tr>
              </thead>
              <tbody>
                {BORROWED_CHORDS.map((chord, i) => (
                  <tr key={chord.chord} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td><strong style={{ color: 'var(--teal)' }}>{chord.chord}</strong></td>
                    <td className={styles.tdMono} style={{ color: 'var(--purple)' }}>{chord.degree}</td>
                    <td>{chord.source}</td>
                    <td>{chord.effect}</td>
                    <td style={{ fontSize: '12px' }}>{chord.typicalUsage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 调式色彩速查 */}
          <h3 className={styles.h3}>调式色彩速查（阶段6-7）</h3>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>调式</th>
                  <th>特征音</th>
                  <th>对应和弦</th>
                  <th>听感</th>
                  <th>实战用法</th>
                </tr>
              </thead>
              <tbody>
                {MODE_APPLICATIONS.map((mode, i) => (
                  <tr key={mode.mode} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td><strong style={{ color: 'var(--purple)' }}>{mode.mode}</strong></td>
                    <td className={styles.tdMono} style={{ color: 'var(--coral)' }}>{mode.characteristicDegree}</td>
                    <td>{mode.correspondingChord}</td>
                    <td>{mode.sound}</td>
                    <td style={{ fontSize: '12px' }}>{mode.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 多调 1645 速查 */}
          <h3 className={styles.h3}>多调 1645 速查（阶段6）</h3>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>调名</th>
                  <th>1级根音</th>
                  <th>1645 和弦</th>
                  <th>251 和弦</th>
                  <th>A弦1级品位</th>
                </tr>
              </thead>
              <tbody>
                {MULTI_KEY_TABLE.map((row, i) => (
                  <tr key={row.key} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td><strong style={{ color: 'var(--purple)' }}>{row.key}</strong></td>
                    <td className={styles.tdMono}>{row.root}</td>
                    <td className={styles.tdMono}>{row.progression1645}</td>
                    <td className={styles.tdMono}>{row.progression251}</td>
                    <td>{row.aStringFret}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 最后一句话 */}
          <div className={styles.principle} style={{ marginTop: '28px' }}>
            <div className={styles.principleTitle}>最后一句话</div>
            <p className={styles.p} style={{ color: 'var(--purple)', marginBottom: 0 }}>
              整个体系就一张地图（C调音阶），七个阶段只是用得越来越立体。
              从今天开始，<strong style={{ color: 'var(--ink)' }}>每次练琴出声音</strong>，
              三个月后你会发现自己开始在「听着弹」而不是「看着弹」——
              那个时刻就是你一直想要的自由。
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
