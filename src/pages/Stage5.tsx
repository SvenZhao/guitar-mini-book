/**
 * Stage5 页面 — 指弹·三层合一
 * 职责：阶段5教程内容，含三层分工说明和综合练习
 * 依赖：UI组件、交互组件、数据层
 */
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { ChordPlayer } from '@/components/interactive/ChordPlayer'
import { STAGES, FINGERPICKING_LAYERS } from '@/data/stages'
import { PROGRESSION_1645 } from '@/data/chords'
import styles from './Page.module.css'

const stage = STAGES[4]

/**
 * Stage5 页面
 * 阶段5：指弹·三层合一
 */
export function Stage5() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage5">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--green-l)', color: 'var(--green)' }}>5</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="green">
            {stage.principle}
          </PrincipleBlock>

          {/* 三层分工 */}
          <h3 className={styles.h3}>5.1 · 三层分工：每根手指的职责</h3>
          <p className={styles.p}>
            指弹的核心不是技巧，是<strong>分工</strong>。三根手指各司其职，同时工作，
            就能让一把吉他发出三个声部的效果。
          </p>

          <div className={styles.fingerCards}>
            {FINGERPICKING_LAYERS.map((layer) => {
              const colorMap: Record<string, { bg: string; border: string; title: string }> = {
                blue: { bg: 'var(--blue-l)', border: 'var(--blue-m)', title: 'var(--blue)' },
                purple: { bg: 'var(--purple-l)', border: 'var(--purple-m)', title: 'var(--purple)' },
                teal: { bg: 'var(--teal-l)', border: 'var(--teal-m)', title: 'var(--teal)' },
              }
              const c = colorMap[layer.color]
              return (
                <div key={layer.finger} className={styles.fingerCard} style={{ background: c.bg, borderColor: c.border }}>
                  <div className={styles.fingerName} style={{ color: c.title }}>{layer.finger}</div>
                  <div className={styles.fingerLayer} style={{ color: c.title }}>{layer.layer}</div>
                  <div className={styles.fingerRole}>{layer.role}</div>
                  <div className={styles.fingerExample}>{layer.example}</div>
                </div>
              )
            })}
          </div>

          <p className={styles.p} style={{ marginTop: '16px' }}>
            {FINGERPICKING_LAYERS.map((l) => l.description).join(' ')}
          </p>

          {/* 建立步骤 */}
          <h3 className={styles.h3}>5.2 · 建立步骤：从两层到三层</h3>
          <p className={styles.p}>
            不要一开始就尝试三层同时。先建立两层，稳定后再加第三层。
          </p>

          <div className={styles.steps}>
            {[
              {
                num: 1,
                title: '两层先建立：拇指低音 + 旋律',
                desc: '拇指固定拨根音，食指即兴走旋律。先只做这两件事。判断标准：闭上眼睛弹，能同时听到低音和旋律两条线。这个分工建立了，加第三层是水到渠成。',
              },
              {
                num: 2,
                title: '加入固定和声音',
                desc: '中指固定按一个和弦内音（比如按着E，3级），让它持续响。拇指走低音，食指走旋律。C和弦时：拇指拨C(1级)，中指按E(3级)持续，食指在上面游走。三层同时，地图没换，只是手指从2根变成3根在工作。',
              },
              {
                num: 3,
                title: '和声层随和弦变化',
                desc: '中间那根手指不再固定。和弦切换时，跟着新和弦的内音换一个音。示例：C时中指按E(3级) → Am时中指移到C(1级) → F时中指按A(6级)。这就是即兴和声的本质：音程关系驱动手指，不是形状驱动。',
              },
              {
                num: 4,
                title: '加入双音和声（进阶）',
                desc: '旋律音下方同时弹一个三度音（往下数两个级数），就是双音和声，听起来像两把吉他。示例：旋律在E(3级) → 下方同时弹C(1级) = 三度和声。这个技巧不需要提前想，只要知道「下方三度」这个规则，在地图上自然就能找到。',
              },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum} style={{ background: 'var(--green-l)', color: 'var(--green)' }}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 和弦内音速查 */}
          <h3 className={styles.h3}>5.3 · 各和弦的和声层选择</h3>
          <p className={styles.p}>
            中指（和声层）在每个和弦上应该按哪个音？下面是1645进行的参考。
            点击和弦卡片可以听到和弦音色。
          </p>

          <ChordPlayer chordNames={PROGRESSION_1645} showFunction={false} />

          <div className={styles.block}>
            <div className={styles.blockTitle}>和声层参考</div>
            <ul className={styles.blockList}>
              <li><strong>C和弦：</strong>中指按E（3级），是和弦最有特色的音</li>
              <li><strong>Am和弦：</strong>中指按C（1级），或保持E（3级）不动</li>
              <li><strong>F和弦：</strong>中指按A（6级），F和弦的三音</li>
              <li><strong>G和弦：</strong>中指按B（7级），G和弦的三音，也是最强导音</li>
            </ul>
          </div>

          {/* 综合练习 */}
          <h3 className={styles.h3}>5.4 · 综合练习：C — Am — F — G 完整指弹</h3>

          <div className={styles.block}>
            <div className={styles.blockTitle}>练习步骤</div>
            <ul className={styles.blockList}>
              <li>拇指按节奏走低音根音：C→A→F→G（每拍一个）</li>
              <li>中指随和弦按对应内音：C按E · Am按C · F按A · G按B</li>
              <li>食指在五声地图上即兴走旋律，遇到好听的地方多停几拍</li>
              <li>从极慢开始，慢到能同时听到三个层次</li>
              <li>不追速度，追「三层都在」这个状态</li>
            </ul>
          </div>

          <div className={styles.block}>
            <div className={styles.blockTitle}>判断标准</div>
            <p className={styles.blockText}>
              闭上眼睛弹。如果你能同时听到：
              <br />• 低音在走（每拍一个根音）
              <br />• 和声在响（中间那个音持续着）
              <br />• 旋律在游走（食指的线条）
              <br /><br />
              那就对了。这三层同时出来的那一刻，就是你一直想要的那种自由。
            </p>
          </div>

          {/* 录音练习 */}
          <h3 className={styles.h3}>5.5 · 录音：最有效的自我反馈</h3>
          <p className={styles.p}>
            每次练习后，用手机录一段，然后听回放。你会发现：
            你以为三层都在，但录音里可能只有两层。
            这种「听回放」的练习，是提升最快的方法。
          </p>

          <div className={styles.block}>
            <div className={styles.blockTitle}>录音听什么</div>
            <ul className={styles.blockList}>
              <li>低音是否稳定，节奏是否均匀</li>
              <li>和声层是否持续，换和弦时是否跟上</li>
              <li>旋律层是否有线条感，还是只是随机的音</li>
              <li>三层的音量是否平衡（低音不要太响，旋律不要太弱）</li>
            </ul>
          </div>

          {/* 声部进行 */}
          <h3 className={styles.h3}>5-4 · 声部进行：三层同步下行</h3>
          <p className={styles.p}>
            指弹的高级技巧是让三个声部同时有方向感地运动。以下是 C—Am—F—G 的三层同步下行示例：
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['声部', 'C和弦', 'Am和弦', 'F和弦', 'G和弦'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'center' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { layer: '旋律层（食指）', notes: ['E(3级)', 'D(2级)', 'C(1级)', 'B(7级)'] },
                  { layer: '和声层（中指）', notes: ['G(5级)', 'E(3级)', 'C(1级)', 'D(2级)'] },
                  { layer: '低音层（拇指）', notes: ['C(1级)', 'A(6级)', 'F(4级)', 'G(5级)'] },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: 600 }}>{row.layer}</td>
                    {row.notes.map((n, j) => (
                      <td key={j} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--ink2)' }}>{n}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>练习要点</div>
            <p className={styles.blockText}>
              旋律层 E→D→C→B 是一条完整的下行线。低音层 C→A→F→G 是 1645 的根音。
              三层同时运动时，整体听感会有「声部流动」的感觉，这是指弹的精髓。
            </p>
          </div>

          {/* 双音旋律 */}
          <h3 className={styles.h3}>5-5 · 双音旋律：三度与六度</h3>
          <p className={styles.p}>
            双音旋律是在旋律音的同时弹一个和声音，让旋律听起来更丰满。
            最常用的是三度和六度双音。
          </p>
          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--green-l)', borderColor: 'var(--green-m, var(--green))' }}>
              <div className={styles.colTitle} style={{ color: 'var(--green)' }}>三度双音规则</div>
              <ul className={styles.colList}>
                <li>旋律音下方数两个级数</li>
                <li>1-3、2-4、3-5、4-6、5-7、6-1、7-2</li>
                <li>效果：温暖、流行感</li>
                <li>示例：旋律E(3级) + 下方C(1级)</li>
              </ul>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>六度双音规则</div>
              <ul className={styles.colList}>
                <li>旋律音下方数五个级数</li>
                <li>1-6、2-7、3-1、4-2、5-3、6-4、7-5</li>
                <li>效果：开阔、古典感</li>
                <li>示例：旋律E(3级) + 下方G(5级，低八度)</li>
              </ul>
            </div>
          </div>

          <GoalBox label="终点" color="green">
            低音、和声、旋律同时出来。一把木吉他，一个人，想弹什么弹什么。这就是你一直想要的那种自由。
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
