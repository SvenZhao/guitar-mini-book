/**
 * Principle 页面 — 核心原则
 * 职责：展示"一张地图，七个层次"的核心方法论，含去形状化测试、调性/指板/音程基础理论
 * 依赖：UI组件、数据层
 */
import { STAGES } from '@/data/stages'
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { StageCard } from '@/components/ui/StageCard'
import { ScaleGrid } from '@/components/ui/ScaleGrid'
import { GoalBox } from '@/components/ui/GoalBox'
import styles from './Page.module.css'

/**
 * Principle 页面
 * 核心方法论：为什么用级数，五个阶段的关系
 */
export function Principle() {
  return (
    <div className={styles.page}>
      {/* Hero 区域 */}
      <section className={styles.hero}>
        <div className={styles.heroTag}>木吉他自学完整体系</div>
        <h1 className={styles.heroTitle}>
          吉他<span className={styles.heroAccent}>自由</span>之路
        </h1>
        <p className={styles.heroDesc}>
          一把木吉他，听到任何一首歌，就能即兴弹旋律、弹和声、加花、指弹。
          不靠记形状，靠听音程。这套方法的终点，是让吉他真正成为你的乐器。
        </p>
        <div className={styles.heroGoals}>
          {[
            '快速找到任何调的任何和弦',
            '听到旋律能快速扒出来',
            '即兴加花，让旋律有情绪',
            '一把吉他弹出三个声部',
          ].map((goal, i) => (
            <div key={i} className={styles.heroGoal}>
              <span className={styles.heroGoalNum}>{i + 1}</span>
              <span>{goal}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 内容区 */}
      <div className={styles.content}>
        {/* 核心原则 */}
        <section className={styles.section} id="principle">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'rgba(74,66,176,0.12)', color: 'var(--purple)' }}>✦</div>
            <div>
              <h2 className={styles.sectionTitle}>一张地图，五个层次</h2>
              <div className={styles.sectionSub}>整个体系的核心方法论</div>
            </div>
          </div>

          <PrincipleBlock title="核心原则" color="purple">
            <strong>吉他不是形状乐器，是音程乐器。</strong>
            你需要的不是记住一百个指型，而是建立一张音高地图——知道每个品格是什么音，
            这个音在当前和弦里是几级，然后用耳朵决定下一个音去哪里。
            <br /><br />
            这套方法只有一张地图：<strong>C调自然大调音阶</strong>。
            五个阶段，是用这张地图做越来越立体的事情。
          </PrincipleBlock>

          <h3 className={styles.h3}>为什么用级数，不用音名？</h3>

          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--coral-l)', borderColor: 'var(--coral)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--coral)' }}>❌ 用音名思考的问题</div>
              <ul className={styles.colList}>
                <li>换调就要重新记一套</li>
                <li>C调学完，G调又是陌生的</li>
                <li>记的是形状，不是音乐</li>
                <li>无法理解和弦之间的关系</li>
              </ul>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>✓ 用级数思考的优势</div>
              <ul className={styles.colList}>
                <li>换调只需平移根音，其他不变</li>
                <li>C调学会，所有调都会了</li>
                <li>理解音乐的内在逻辑</li>
                <li>能即兴、能扒歌、能加花</li>
              </ul>
            </div>
          </div>

          <h3 className={styles.h3}>C 调音阶地图</h3>
          <p className={styles.p}>这是整个体系的基础。7个音，每个音有固定的级数和功能。记住这张地图，就是建立了音乐的坐标系。</p>
          <ScaleGrid />

          <div className={styles.ruleCallout}>
            <div className={styles.rcTitle}>核心规则</div>
            <div className={styles.rcText}>
              <em>1级最稳，5级张力最强，7级是最强导音。</em>
              <br />
              旋律的运动，就是在这些音之间制造张力和解决。
            </div>
          </div>

          {/* 去形状化测试 */}
          <h3 className={styles.h3}>「去形状化」测试</h3>
          <div className={styles.block}>
            <div className={styles.blockTitle}>用 Em 和弦问自己三个问题</div>
            <ol className={styles.blockOl}>
              <li>Em 和弦里有哪三个音？（答：E、G、B）</li>
              <li>在 C 调里，这三个音分别是几级？（答：3级、5级、7级）</li>
              <li>如果我在 Em 和弦上弹旋律，哪个音落下去最稳？（答：3级E，因为它是根音）</li>
            </ol>
            <p style={{ fontSize: '14px', color: 'var(--ink2)', marginTop: '8px', marginBottom: 0 }}>
              如果你能回答这三个问题，你就已经在用音程思维了。如果不能，这套方法就是为你设计的。
            </p>
          </div>

          {/* 1.1 调性理论 */}
          <h3 className={styles.h3}>1.1 · 调性理论：引力场</h3>
          <p className={styles.p}>
            调性是一个<strong>引力场</strong>。在 C 调里，C 音是引力中心，所有其他音都在向它靠拢。
            这就是为什么旋律落在 C 上感觉「到家了」，落在 B 上感觉「还没到」。
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>C 大调音程结构（全全半全全全半）</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: 'var(--paper2)' }}>
                    {['级数', '1', '2', '3', '4', '5', '6', '7', '1(高八度)'].map((h) => (
                      <th key={h} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {['音名', 'C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'].map((n) => (
                      <td key={n} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center' }}>{n}</td>
                    ))}
                  </tr>
                  <tr>
                    {['音程', '—', '全音', '全音', '半音', '全音', '全音', '全音', '半音'].map((n, i) => (
                      <td key={i} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center', color: n === '半音' ? 'var(--coral)' : 'var(--ink2)' }}>{n}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 1.2 指板坐标系 */}
          <h3 className={styles.h3}>1.2 · 指板坐标系</h3>
          <p className={styles.p}>
            指板是一个二维坐标系：<strong>横轴是品位（音高），纵轴是弦（音色）</strong>。
            同一品位往下一根弦，音高升高5个半音（纯四度）；第2弦例外，升高4个半音（大三度）。
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>六弦开放弦音级数（C调）</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: 'var(--paper2)' }}>
                    {['弦号', '6弦（最粗）', '5弦', '4弦', '3弦', '2弦', '1弦（最细）'].map((h) => (
                      <th key={h} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {['开放弦音名', 'E', 'A', 'D', 'G', 'B', 'E'].map((n) => (
                      <td key={n} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center' }}>{n}</td>
                    ))}
                  </tr>
                  <tr>
                    {['C调级数', '3级', '6级', '2级', '5级', '7级', '3级'].map((n) => (
                      <td key={n} style={{ padding: '6px 10px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--purple)' }}>{n}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>跨弦找同音规律</div>
            <ul className={styles.blockList}>
              <li>同一个音，在相邻弦上往低品方向移5品（2-3弦之间移4品）可以找到</li>
              <li>例：5弦3品是C(1级) → 4弦8品也是C(1级)</li>
              <li>例：5弦3品是C(1级) → 6弦8品也是C(1级)</li>
              <li>这个规律让你在任何弦上都能找到同一个音的多个位置</li>
            </ul>
          </div>

          {/* 1.3 音程与张力 */}
          <h3 className={styles.h3}>1.3 · 音程与张力：五个解决关系</h3>
          <p className={styles.p}>
            音程不只是距离，是<strong>张力-解决关系</strong>。以下五个关系是旋律运动的核心驱动力。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['张力音', '目标音', '运动方向', '张力强度', '典型场景'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { tension: '7级(B)', target: '1级(C)', dir: '上行半音', strength: '★★★★★', scene: 'G→C 解决，最强导音' },
                  { tension: '4级(F)', target: '3级(E)', dir: '下行半音', strength: '★★★★', scene: 'F和弦→C和弦，甜味收尾' },
                  { tension: '2级(D)', target: '1级(C)', dir: '下行全音', strength: '★★★', scene: '旋律收尾，自然下行' },
                  { tension: '6级(A)', target: '5级(G)', dir: '下行全音', strength: '★★★', scene: 'Am→G，忧郁下行' },
                  { tension: '5级(G)', target: '1级(C)', dir: '下行纯四度', strength: '★★', scene: '属音回主音，开阔感' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--coral)' }}>{row.tension}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--teal)' }}>{row.target}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>{row.dir}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)' }}>{row.strength}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)' }}>{row.scene}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className={styles.h3}>七个阶段的关系</h3>
          <p className={styles.p}>七个阶段不是七门课，是同一张地图的七种用法。每个阶段都建立在前一个阶段的基础上，但不需要完全精通才能进入下一阶段。</p>

          {STAGES.map((stage) => (
            <StageCard key={stage.id} stage={stage} expanded={false} />
          ))}

          <GoalBox label="终点" color="purple">
            低音、和声、旋律同时出来。一把木吉他，一个人，想弹什么弹什么。
            这就是你一直想要的那种自由。
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
