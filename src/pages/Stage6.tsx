/**
 * Stage6 页面 — 节奏·多调自由
 * 职责：阶段6教程内容，含节奏内化、用节奏造句、多调训练、调式实际应用
 * 依赖：UI组件、数据层
 */
import { useState } from 'react'
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { STAGES, MODE_APPLICATIONS } from '@/data/stages'
import { MULTI_KEY_TABLE } from '@/data/practiceData'
import styles from './Page.module.css'

const stage = STAGES[5]

/**
 * 多调速查表组件
 * 支持切换查看 1645 或 251 进行
 */
function MultiKeyTable() {
  const [mode, setMode] = useState<'1645' | '251'>('1645')

  return (
    <div>
      <div className={styles.modeSwitch} style={{ marginBottom: '12px' }}>
        <button
          className={`${styles.modeSwitchBtn} ${mode === '1645' ? styles.modeSwitchBtnActive : ''}`}
          onClick={() => setMode('1645')}
        >
          1645 进行
        </button>
        <button
          className={`${styles.modeSwitchBtn} ${mode === '251' ? styles.modeSwitchBtnActive : ''}`}
          onClick={() => setMode('251')}
        >
          251 进行
        </button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: 'var(--paper2)' }}>
              {['调名', '1级根音', mode === '1645' ? '1645 和弦' : '251 和弦', 'A弦1级品位'].map((h) => (
                <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MULTI_KEY_TABLE.map((row, i) => (
              <tr key={row.key} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: 700, color: 'var(--purple)' }}>{row.key}</td>
                <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>{row.root}</td>
                <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)' }}>
                  {mode === '1645' ? row.progression1645 : row.progression251}
                </td>
                <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink3)' }}>{row.aStringFret}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/**
 * Stage6 页面
 * 阶段6：节奏·多调自由
 */
export function Stage6() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage6">
          {/* 阶段标题 */}
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--purple-l)', color: 'var(--purple)' }}>6</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="purple">
            {stage.principle}
          </PrincipleBlock>

          {/* 节奏内化 */}
          <h3 className={styles.h3}>6-1 · 节奏内化：正拍与反拍</h3>
          <p className={styles.p}>
            节奏不是「对的时间弹音符」，是「用时间本身创造情绪」。
            同一个音，弹在正拍和反拍，情绪完全不同。
          </p>
          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--blue-l)', borderColor: 'var(--blue-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--blue)' }}>正拍（On the beat）</div>
              <ul className={styles.colList}>
                <li>落在 1、2、3、4 拍上</li>
                <li>情绪：稳定、宣告、确定</li>
                <li>听感：「到了」「落地」</li>
                <li>适合：乐句开头、和弦根音</li>
              </ul>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--purple-l)', borderColor: 'var(--purple-m, var(--purple))' }}>
              <div className={styles.colTitle} style={{ color: 'var(--purple)' }}>反拍（Off the beat）</div>
              <ul className={styles.colList}>
                <li>落在 1+、2+、3+、4+ 拍上</li>
                <li>情绪：流动、期待、律动感</li>
                <li>听感：「还没到」「往前冲」</li>
                <li>适合：乐句内部、切分音</li>
              </ul>
            </div>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>基础律动训练方法</div>
            <ol className={styles.blockOl}>
              <li>开节拍器（60bpm），在 1645 上只弹节奏，不管音高</li>
              <li>先只弹正拍，感受「落地」的感觉</li>
              <li>换成只弹反拍，感受「悬浮」的感觉</li>
              <li>混合：正拍弹一个音，反拍弹另一个音</li>
              <li>最后：让节奏引导你的旋律，而不是旋律引导节奏</li>
            </ol>
          </div>

          {/* 用节奏造句 */}
          <h3 className={styles.h3}>6-2 · 用节奏造句：乐句三段结构</h3>
          <p className={styles.p}>
            好的即兴乐句像一句话：有开头、有发展、有结尾。
            「一句话」即兴练习：每次只弹一句，然后停下来。
          </p>
          <div className={styles.steps}>
            {[
              {
                num: 1,
                title: '起（Opening）',
                desc: '从一个稳定音开始，通常是正拍。建立主题，让听者知道「这句话开始了」。推荐：从1级或3级开始，节奏清晰。',
              },
              {
                num: 2,
                title: '发展（Development）',
                desc: '用2-3个音发展主题，可以上行或下行，可以加切分节奏。这是乐句的「中间」，制造期待感。',
              },
              {
                num: 3,
                title: '落（Landing）',
                desc: '落在一个稳定音上，通常是和弦内音。让听者感受到「这句话结束了」。推荐：落在1级、3级或5级。',
              },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum} style={{ background: 'var(--purple-l)', color: 'var(--purple)' }}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.ruleCallout}>
            <div className={styles.rcTitle}>「提前半拍进入」技巧</div>
            <div className={styles.rcText}>
              <em>每句旋律从反拍开始，而不是正拍。</em>
              <br />
              这是大量流行和爵士乐句的核心律动来源。提前半拍进入，让乐句有「往前冲」的推进感。
            </div>
          </div>

          {/* 多调训练 */}
          <h3 className={styles.h3}>6-3 · 多调训练：平移整张地图</h3>
          <p className={styles.p}>
            多调不是学新东西，是把已知的整个平移。C调学会的所有音程关系，在G调、D调里完全一样，
            只是根音换了。<strong>不要夹变调夹，直接找那个调的位置。</strong>
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>D调过渡练习（推荐第一个练的调）</div>
            <ul className={styles.blockList}>
              <li>D调1级：4弦开放弦（D），或5弦5品</li>
              <li>D调1645：D — Bm — G — A</li>
              <li>D调五声：D(1)、E(2)、F#(3)、A(5)、B(6)</li>
              <li>练习：在D调1645上，用D调五声即兴，不夹变调夹</li>
            </ul>
          </div>

          <h3 className={styles.h3}>多调速查表</h3>
          <p className={styles.p}>
            以下是六个常用调的完整速查。切换查看 1645 或 251 进行。
          </p>
          <MultiKeyTable />

          {/* 调式实际应用 */}
          <h3 className={styles.h3}>6-4 · 调式实际应用：Dorian 与 Mixolydian</h3>
          <p className={styles.p}>
            调式是在同一个调里，强调不同的音，产生不同的色彩。
            不需要记所有调式，先掌握最常用的两个：Dorian 和 Mixolydian。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['调式', '特征音', '对应和弦', '听感', '实战用法'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MODE_APPLICATIONS.slice(0, 2).map((mode, i) => (
                  <tr key={mode.mode} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: 700, color: 'var(--purple)' }}>{mode.mode}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--coral)' }}>{mode.characteristicDegree}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>{mode.correspondingChord}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)' }}>{mode.sound}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)' }}>{mode.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>调式探索练习</div>
            <ul className={styles.blockList}>
              <li><strong>Dorian 练习：</strong>在 1645 的 Dm 段落，主动强调 B 音（大6度），感受与正常 C 调的颜色差异</li>
              <li><strong>Mixolydian 练习：</strong>在 G 和弦段落，加入 F 音（b7），给 G 和弦更多摇滚色彩</li>
              <li>每次只练一种调式，专注感受它的特征音</li>
            </ul>
          </div>

          <GoalBox label="过关标准" color="purple">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
