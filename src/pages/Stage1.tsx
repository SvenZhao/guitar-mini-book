/**
 * Stage1 页面 — 认音·建立地图
 * 职责：阶段1教程内容，含交互式指板图和单弦认音练习
 * 依赖：UI组件、交互组件、数据层
 */
import { useState } from 'react'
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { ScaleGrid } from '@/components/ui/ScaleGrid'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'
import { FretBoard } from '@/components/interactive/FretBoard'
import { ScalePlayer } from '@/components/interactive/ScalePlayer'
import { STAGES } from '@/data/stages'
import styles from './Page.module.css'

const stage = STAGES[0]

/**
 * Stage1 页面
 * 阶段1：认音·建立地图
 */
export function Stage1() {
  const [fretboardMode, setFretboardMode] = useState<'pentatonic' | 'scale'>('scale')

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage1">
          {/* 阶段标题 */}
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--blue-l)', color: 'var(--blue)' }}>1</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="blue">
            {stage.principle}
          </PrincipleBlock>

          {/* 为什么要认音 */}
          <h3 className={styles.h3}>1.1 · 为什么要用级数，不用音名</h3>
          <p className={styles.p}>
            大多数人学吉他，记的是「C和弦的手型」「Am和弦的手型」。
            这种学法的问题是：你记住的是形状，不是音乐。换个调，形状就不一样了，又要重新记。
          </p>
          <p className={styles.p}>
            <strong>级数思维</strong>是不同的：你记住的是「1级是主音，最稳定」「5级是属音，有张力」「7级是导音，最想解决到1级」。
            这些关系在任何调里都成立。C调学会了，G调只是把整张地图平移，关系完全一样。
          </p>

          <div className={styles.block}>
            <div className={styles.blockTitle}>一个具体的例子</div>
            <p className={styles.blockText}>
              你唱「小星星」的旋律：1-1-5-5-6-6-5。这是级数。
              在C调，这就是 C-C-G-G-A-A-G。
              在G调，这就是 G-G-D-D-E-E-D。
              <strong>旋律没变，只是根音换了。</strong>
              用级数思考，你只需要学一次。
            </p>
          </div>

          {/* C调音阶 */}
          <h3 className={styles.h3}>1.2 · C 调音阶：你的地图</h3>
          <p className={styles.p}>C调自然大调有7个音，每个音有固定的级数。这7个音就是你的地图，所有的旋律、和弦、即兴都在这张地图上发生。</p>
          <ScaleGrid />

          <div className={styles.block}>
            <div className={styles.blockTitle}>记忆口诀</div>
            <p className={styles.blockText}>
              <strong>1级（C）最稳</strong>——旋律的家，落在这里最安全<br />
              <strong>5级（G）张力</strong>——想回家，但还没到<br />
              <strong>7级（B）最强张力</strong>——导音，强烈想解决到1级<br />
              <strong>6级（A）忧郁</strong>——关系小调的根音，带情绪<br />
              <strong>2、3、4级</strong>——过渡音，连接各个稳定点
            </p>
          </div>

          {/* 交互式指板图 */}
          <h3 className={styles.h3}>1.3 · 交互式指板图</h3>
          <p className={styles.p}>
            下面是完整的吉他指板（0-12品）。点击任意位置可以听到该音的音高。
            颜色代表该音在C调中的级数。
          </p>

          <div className={styles.modeSwitch}>
            <button
              className={`${styles.modeSwitchBtn} ${fretboardMode === 'scale' ? styles.modeSwitchBtnActive : ''}`}
              onClick={() => setFretboardMode('scale')}
            >
              C调音阶（7音）
            </button>
            <button
              className={`${styles.modeSwitchBtn} ${fretboardMode === 'pentatonic' ? styles.modeSwitchBtnActive : ''}`}
              onClick={() => setFretboardMode('pentatonic')}
            >
              五声音阶（5音）
            </button>
          </div>

          <FretBoard
            highlightMode={fretboardMode}
            fretRange={[0, 12]}
            showFretMarkers={true}
            playable={true}
          />

          {/* 单弦认音练习 */}
          <h3 className={styles.h3}>1.4 · 单弦认音练习</h3>
          <p className={styles.p}>
            认音的第一步：在单根弦上，找到所有C调音阶的位置。
            选择一根弦，点击音符听音，<strong>同时大声说出它的级数</strong>。
            这个「嘴巴说级数」的动作非常关键，它帮助你建立音高和级数的直接联系。
          </p>

          <ScalePlayer mode="single-string" defaultStringIndex={4} />

          <div className={styles.block}>
            <div className={styles.blockTitle}>练习方法</div>
            <ul className={styles.blockList}>
              <li>每天选一根弦，从开放弦走到12品</li>
              <li>每弹一个音，嘴巴说出它的级数（不是音名）</li>
              <li>先认1、3、5三个音，再认其他音</li>
              <li>6根弦都要练，不要只练一根</li>
            </ul>
          </div>

          {/* 常见问题 */}
          <h3 className={styles.h3}>1.5 · 常见问题</h3>

          <CollapsibleSection title="我需要记住所有品格的音名吗？" subtitle="关于记忆量的问题">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              不需要死记。你只需要记住几个锚点：
              <br />• 5弦3品是C（1级）
              <br />• 5弦5品是D（2级）
              <br />• 5弦7品是E（3级）
              <br /><br />
              其他音从这些锚点推算。随着练习，你会自然记住常用位置。
            </p>
          </CollapsibleSection>

          <CollapsibleSection title="认音要练多久才能进入下一阶段？" subtitle="关于进度的问题">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              过关标准：<strong>闭上眼睛，随机拨一根弦的任意品格，能在3秒内说出它是几级。</strong>
              <br /><br />
              不需要6根弦都达到这个标准才能继续。先在1-2根弦上达到，就可以开始阶段2了。
              认音是贯穿整个学习过程的练习，不是一次性完成的。
            </p>
          </CollapsibleSection>

          <CollapsibleSection title="为什么要从C调开始？" subtitle="关于调式选择的问题">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              C调没有升降号，是最「干净」的调。在指板上，C调的音阶位置最规律，
              最容易建立音程感。学会C调之后，其他调只是平移，不需要重新学。
            </p>
          </CollapsibleSection>

          {/* CAGED 解剖练习 */}
          <h3 className={styles.h3}>1-1 · CAGED 解剖练习：开放和弦的级数解剖</h3>
          <p className={styles.p}>
            「去形状化」的第一步：把你已经会的开放和弦，逐弦分析每根弦弹的是几级。
            这个练习会让你意识到：你一直在弹音程，只是没有意识到。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['和弦', '6弦', '5弦', '4弦', '3弦', '2弦', '1弦'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'center' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { chord: 'C', strings: ['×', '1级(C)', '5级(G)', '1级(C)', '3级(E)', '1级(C)'] },
                  { chord: 'Am', strings: ['×', '6级(A)', '3级(E)', '6级(A)', '1级(C)', '6级(A)'] },
                  { chord: 'G', strings: ['5级(G)', '2级(D)', '5级(G)', '7级(B)', '3级(E)', '5级(G)'] },
                  { chord: 'Em', strings: ['3级(E)', '7级(B)', '3级(E)', '5级(G)', '7级(B)', '3级(E)'] },
                  { chord: 'D', strings: ['×', '×', '2级(D)', '6级(A)', '3级(F#)', '2级(D)'] },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: 700, color: 'var(--blue)' }}>{row.chord}</td>
                    {row.strings.map((s, j) => (
                      <td key={j} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'center', color: s === '×' ? 'var(--ink3)' : 'var(--ink2)' }}>{s}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>练习方法</div>
            <p className={styles.blockText}>
              按住一个和弦，逐弦拨弦，同时说出「这根弦是几级」。
              不要看表，先自己推算，再对照验证。每天一个和弦，一周内把五个都过一遍。
            </p>
          </div>

          {/* 单弦级数详表 */}
          <h3 className={styles.h3}>1-2 · 单弦走级数详表</h3>
          <p className={styles.p}>
            六根弦完整的品位→级数对照。记住锚点（1级C的位置），其他从锚点推算。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['弦', '0品', '1品', '2品', '3品', '4品', '5品', '6品', '7品', '8品', '9品', '10品', '11品', '12品'].map((h) => (
                    <th key={h} style={{ padding: '5px 8px', border: '1px solid var(--border)', textAlign: 'center', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { string: '6弦(E)', degrees: ['3', '—', '—', '4', '—', '5', '—', '6', '—', '7', '—', '—', '1'] },
                  { string: '5弦(A)', degrees: ['6', '—', '7', '—', '—', '1', '—', '2', '—', '3', '—', '4', '5'] },
                  { string: '4弦(D)', degrees: ['2', '—', '3', '—', '4', '5', '—', '6', '—', '7', '—', '—', '1'] },
                  { string: '3弦(G)', degrees: ['5', '—', '6', '—', '7', '—', '—', '1', '—', '2', '—', '3', '4'] },
                  { string: '2弦(B)', degrees: ['7', '—', '—', '1', '—', '2', '—', '3', '—', '4', '5', '—', '6'] },
                  { string: '1弦(E)', degrees: ['3', '—', '—', '4', '—', '5', '—', '6', '—', '7', '—', '—', '1'] },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '5px 8px', border: '1px solid var(--border)', fontWeight: 600, whiteSpace: 'nowrap' }}>{row.string}</td>
                    {row.degrees.map((d, j) => (
                      <td key={j} style={{
                        padding: '5px 8px',
                        border: '1px solid var(--border)',
                        textAlign: 'center',
                        background: d === '1' ? 'var(--blue-l)' : d === '5' ? 'var(--teal-l)' : d === '7' ? 'var(--coral-l)' : 'transparent',
                        color: d === '1' ? 'var(--blue)' : d === '5' ? 'var(--teal)' : d === '7' ? 'var(--coral)' : d === '—' ? 'var(--ink3)' : 'var(--ink2)',
                        fontWeight: ['1', '5', '7'].includes(d) ? 700 : 400,
                      }}>{d}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.p} style={{ fontSize: '12px', color: 'var(--ink3)' }}>
            蓝色=1级(C)，绿色=5级(G)，红色=7级(B)，「—」表示非C调自然大调音
          </p>

          <GoalBox label="过关标准" color="blue">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
