/**
 * Stage7 页面 — 乐句·美学自评
 * 职责：阶段7教程内容，含动机发展、弧线设计、Call&Response、录音自评、借用和弦、终极标准
 * 依赖：UI组件、数据层
 */
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { STAGES, MOTIF_VARIATIONS, BORROWED_CHORDS, MODE_APPLICATIONS } from '@/data/stages'
import styles from './Page.module.css'

const stage = STAGES[6]

/**
 * Stage7 页面
 * 阶段7：乐句·美学自评
 */
export function Stage7() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage7">
          {/* 阶段标题 */}
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>7</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="teal">
            {stage.principle}
          </PrincipleBlock>

          {/* 动机发展 */}
          <h3 className={styles.h3}>7-1 · 动机发展：六种变形方式</h3>
          <p className={styles.p}>
            动机是一个 2-4 个音的旋律片段，是即兴的「种子」。
            掌握六种变形方式，一个动机可以发展出整段即兴。
          </p>
          <div className={styles.ornamentList}>
            {MOTIF_VARIATIONS.map((variation, index) => (
              <div key={index} className={styles.ornamentCard}>
                <div className={styles.ornamentHeader}>
                  <div className={styles.ornamentNum}>{index + 1}</div>
                  <div>
                    <div className={styles.ornamentName}>{variation.name}</div>
                    <div className={styles.ornamentUsage}>{variation.example}</div>
                  </div>
                </div>
                <div className={styles.ornamentDesc}>{variation.description}</div>
              </div>
            ))}
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>动机发展练习</div>
            <ol className={styles.blockOl}>
              <li>设计一个 3 个音的动机（如 C→D→E，1→2→3）</li>
              <li>用「重复」弹两遍，建立主题感</li>
              <li>用「倒置」弹下行版本（E→D→C）</li>
              <li>用「节奏变形」改变时值，保持音高</li>
              <li>用「移位」把整个动机平移到 5 级（G→A→B）</li>
              <li>整段即兴只用这一个动机的变形，不引入新材料</li>
            </ol>
          </div>

          {/* 制造弧线 */}
          <h3 className={styles.h3}>7-2 · 制造弧线：8-16 小节即兴结构</h3>
          <p className={styles.p}>
            好的即兴有弧线：有开始、有发展、有高潮、有落幕。
            不是随机弹音符，是讲一个有结构的故事。
          </p>
          <div className={styles.steps}>
            {[
              {
                num: 1,
                title: '起点（第 1-2 小节）',
                desc: '从低音区或中音区开始，节奏简单，音符少。建立主题动机，让听者记住这个「种子」。不要一开始就弹高音，留空间给高潮。',
              },
              {
                num: 2,
                title: '发展（第 3-8 小节）',
                desc: '逐步增加复杂度：音域上移、节奏加密、动机变形。每2小节有一个小的变化，保持听者的注意力。',
              },
              {
                num: 3,
                title: '高潮（第 9-12 小节）',
                desc: '到达最高音区，节奏最密集，情绪最饱满。可以用借用和弦或次属和弦制造色彩变化。高潮不能太长，4小节足够。',
              },
              {
                num: 4,
                title: '落幕（第 13-16 小节）',
                desc: '从高音区下行，节奏稀疏，最后落在1级或5级。让听者感受到「这段结束了」。落幕要有意识地收，不要突然停。',
              },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Call & Response */}
          <h3 className={styles.h3}>7-3 · Call & Response：问答结构</h3>
          <p className={styles.p}>
            Call & Response 是音乐中最古老的对话结构。
            Call（问）落在不稳定音，制造期待；Response（答）解决到稳定音，带来满足感。
          </p>
          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--coral-l)', borderColor: 'var(--coral)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--coral)' }}>Call（问）</div>
              <ul className={styles.colList}>
                <li>落在不稳定音（2、4、7级）</li>
                <li>节奏上扬，有期待感</li>
                <li>通常在和弦进行的前半段</li>
                <li>示例：弹到 D（2级）停住</li>
              </ul>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>Response（答）</div>
              <ul className={styles.colList}>
                <li>解决到稳定音（1、3、5级）</li>
                <li>节奏下行，有满足感</li>
                <li>通常在和弦进行的后半段</li>
                <li>示例：从 D 下行到 C（1级）</li>
              </ul>
            </div>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>与原唱对话练习</div>
            <p className={styles.blockText}>
              播放一首歌，把原唱当对话的另一方：
              原唱唱一句（Call），你在吉他上回一句（Response）。
              不是照着唱，是「回应」他唱的，情绪要接上。
              这个练习会让你的即兴从「弹音符」变成「说话」。
            </p>
          </div>

          {/* 录音自评系统 */}
          <h3 className={styles.h3}>7-4 · 录音自评系统：三遍听法</h3>
          <p className={styles.p}>
            录音是最诚实的老师。每次练习后录一段，用三遍听法分析。
          </p>
          <div className={styles.steps}>
            {[
              {
                num: 1,
                title: '第一遍：听节奏',
                desc: '只关注节奏，不管音符对不对。节奏稳不稳？有没有律动感？乐句的开始和结束是否清晰？',
              },
              {
                num: 2,
                title: '第二遍：听音符',
                desc: '关注音符选择。有没有明显的「错音」？音符和和弦的关系是否合适？有没有用到加花和张力音？',
              },
              {
                num: 3,
                title: '第三遍：听乐句感',
                desc: '整体听，感受有没有弧线、有没有乐句感。这段即兴像一段话还是一堆词？有没有高潮和落幕？',
              },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>记录规则</div>
            <ul className={styles.blockList}>
              <li>每次录音后写 3 行笔记：做到的一件事、没做到的一件事、下次重点</li>
              <li>一个月后回看笔记，你会看到清晰的进步轨迹</li>
              <li>不要删掉「弹得不好」的录音，它们是最真实的基准线</li>
            </ul>
          </div>

          {/* 高级和声：借用和弦 */}
          <h3 className={styles.h3}>7-5 · 高级和声：借用和弦速查</h3>
          <p className={styles.p}>
            借用和弦是从平行小调借来的和弦，用在大调进行里制造色彩变化。
            不需要全部掌握，先从 Fm 开始，感受颜色突然变暗的效果。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--paper2)' }}>
                  {['和弦', '级数', '来源', '听感效果', '典型用法'].map((h) => (
                    <th key={h} style={{ padding: '8px 12px', border: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BORROWED_CHORDS.map((chord, i) => (
                  <tr key={chord.chord} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--paper2)' }}>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', fontWeight: 700, color: 'var(--teal)' }}>{chord.chord}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--purple)' }}>{chord.degree}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink3)' }}>{chord.source}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)' }}>{chord.effect}</td>
                    <td style={{ padding: '8px 12px', border: '1px solid var(--border)', color: 'var(--ink2)', fontSize: '12px' }}>{chord.typicalUsage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>耳感训练方法</div>
            <ul className={styles.blockList}>
              <li>先只用 Fm：把 1645 里的 F 换成 Fm，感受颜色变暗的瞬间</li>
              <li>录音对比：同一段进行，一次用 F，一次用 Fm，听差异</li>
              <li>在旋律上：Fm 出现时，主动弹 Ab（降6级），强化借用和弦的色彩</li>
            </ul>
          </div>

          {/* 调式色彩速查 */}
          <h3 className={styles.h3}>调式色彩速查</h3>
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
                {MODE_APPLICATIONS.map((mode, i) => (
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

          {/* 终极判断标准 */}
          <h3 className={styles.h3}>7-6 · 终极判断标准：五条中高级标志</h3>
          <p className={styles.p}>
            以下五条是判断即兴是否达到中高级水平的标准。
            不需要全部达到，但每一条都值得追求。
          </p>
          <div className={styles.ornamentList}>
            {[
              {
                title: '每个音都有理由',
                desc: '能解释自己为什么用某个音。不是「感觉好听」，而是「这是7级导音，我要解决到1级」。',
              },
              {
                title: '停顿比音符更重要',
                desc: '知道什么时候不弹。停顿制造空间，空间制造期待。能主动控制停顿的位置和长度。',
              },
              {
                title: '有弧线，有乐句感',
                desc: '8小节即兴能听出起点、发展、高潮、落幕。不是一堆音符，是一段有结构的音乐。',
              },
              {
                title: '能融入，不是覆盖',
                desc: '有人放和弦背景，你能融入其中演奏，而不是在上面弹音符。你的旋律和和弦是对话，不是竞争。',
              },
              {
                title: '换调不需要重新想',
                desc: '在任何调里即兴，不需要停下来想「这个调的音是什么」。音程关系已经内化，调只是根音的位置。',
              },
            ].map((item, index) => (
              <div key={index} className={styles.ornamentCard}>
                <div className={styles.ornamentHeader}>
                  <div className={styles.ornamentNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>
                    {index + 1}
                  </div>
                  <div>
                    <div className={styles.ornamentName}>{item.title}</div>
                  </div>
                </div>
                <div className={styles.ornamentDesc}>{item.desc}</div>
              </div>
            ))}
          </div>

          <GoalBox label="终极目标" color="teal">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
