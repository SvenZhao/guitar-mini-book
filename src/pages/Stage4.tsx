/**
 * Stage4 页面 — 即兴·加花变化
 * 职责：阶段4教程内容，含加花技巧演示、代理和弦变体、次属和弦、即兴心理训练
 * 依赖：UI组件、交互组件、数据层
 */
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { ChordProgression } from '@/components/ui/ChordProgression'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'
import { ChordPlayer } from '@/components/interactive/ChordPlayer'
import { FretBoard } from '@/components/interactive/FretBoard'
import { STAGES, ORNAMENTS, PROXY_CHORDS } from '@/data/stages'
import { PROGRESSION_1645, PROGRESSION_251 } from '@/data/chords'
import styles from './Page.module.css'

const stage = STAGES[3]

/**
 * Stage4 页面
 * 阶段4：即兴·加花变化
 */
export function Stage4() {
  const chords1645 = PROGRESSION_1645.map((name) => ({ name, degree: '', notes: '' }))
  const chords251 = PROGRESSION_251.map((name) => ({ name, degree: '', notes: '' }))

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage4">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--amber-l)', color: 'var(--amber)' }}>4</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="amber">
            {stage.principle}
          </PrincipleBlock>

          {/* 什么是加花 */}
          <h3 className={styles.h3}>4.1 · 加花的本质：张力与解决</h3>
          <p className={styles.p}>
            加花不是「弹更多音」，而是「制造张力，然后解决」。
            张力音是不属于当前和弦的音，它制造不稳定感；目标音是和弦内音，它带来稳定感。
            这个「张力→解决」的运动，就是旋律有情绪的原因。
          </p>

          <div className={styles.ruleCallout}>
            <div className={styles.rcTitle}>加花公式</div>
            <div className={styles.rcText}>
              <em>张力音（非和弦音）→ 目标音（和弦内音）</em>
              <br />
              这个运动可以是上行，也可以是下行。距离可以是半音，也可以是全音。
            </div>
          </div>

          {/* 五个加花动作 */}
          <h3 className={styles.h3}>4.2 · 五个最常用的加花动作</h3>
          <p className={styles.p}>这五个加花动作覆盖了流行音乐中90%的旋律装饰。先掌握这五个，再探索其他。</p>

          <div className={styles.ornamentList}>
            {ORNAMENTS.map((ornament, index) => (
              <div key={index} className={styles.ornamentCard}>
                <div className={styles.ornamentHeader}>
                  <div className={styles.ornamentNum}>{index + 1}</div>
                  <div>
                    <div className={styles.ornamentName}>{ornament.name}</div>
                    <div className={styles.ornamentUsage}>{ornament.usage}</div>
                  </div>
                  <div className={styles.ornamentArrow}>
                    <span className={styles.ornamentNote} style={{ background: 'var(--coral-l)', color: 'var(--coral)' }}>
                      {ornament.tensionNote}（{ornament.tensionDegree}级）
                    </span>
                    <span className={styles.ornamentDir}>{ornament.direction === 'up' ? '↑' : '↓'}</span>
                    <span className={styles.ornamentNote} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>
                      {ornament.targetNote}（{ornament.targetDegree}级）
                    </span>
                  </div>
                </div>
                <div className={styles.ornamentDesc}>{ornament.description}</div>
              </div>
            ))}
          </div>

          {/* 加花在指板上的位置 */}
          <h3 className={styles.h3}>4.3 · 加花音在指板上的位置</h3>
          <p className={styles.p}>
            下面的指板展示了C调音阶的所有音符位置。加花的张力音（如7级B、4级F）
            和目标音（如1级C、3级E）都在这张地图上。练习：找到每个加花动作的两个音在指板上的位置。
          </p>
          <FretBoard highlightMode="scale" fretRange={[0, 9]} playable={true} />

          {/* 和弦切换处的加花 */}
          <h3 className={styles.h3}>4.4 · 和弦切换处的加花</h3>
          <p className={styles.p}>
            加花最有效的位置是<strong>和弦切换的前一拍</strong>。
            在切换前，用一个邻音「预示」下一个和弦的根音，就能让和弦切换听起来更流畅、更有音乐性。
          </p>

          <ChordProgression chords={chords1645} />

          <div className={styles.block}>
            <div className={styles.blockTitle}>1645 各切换点的加花</div>
            <ul className={styles.blockList}>
              <li><strong>C → Am：</strong>在C和弦最后，弹B（7级）→ A（6级），预示Am的根音</li>
              <li><strong>Am → F：</strong>在Am和弦最后，弹G（5级）→ F（4级），预示F的根音</li>
              <li><strong>F → G：</strong>在F和弦最后，弹E（3级）→ G（5级），上行到G的根音</li>
              <li><strong>G → C：</strong>在G和弦最后，弹B（7级）→ C（1级），最强的导音解决</li>
            </ul>
          </div>

          {/* 251 进行的加花 */}
          <h3 className={styles.h3}>4.5 · 251 进行：最强的和声运动</h3>
          <p className={styles.p}>
            251（Dm — G — C）的张力来自和弦内音的运动。
            Dm的4级F → G的7级B → C的1级C，这条线是251进行的内在逻辑。
          </p>

          <ChordProgression chords={chords251} />
          <ChordPlayer chordNames={PROGRESSION_251} showFunction={true} />

          <div className={styles.block}>
            <div className={styles.blockTitle}>251 的旋律线</div>
            <p className={styles.blockText}>
              在251进行上，可以用这条旋律线：
              <strong> F（4级）→ B（7级）→ C（1级）</strong>
              <br />
              Dm时弹F，G时弹B，C时弹C。这三个音是251进行最有代表性的旋律线，
              听起来有强烈的方向感和解决感。
            </p>
          </div>

          {/* 双音和声 */}
          <h3 className={styles.h3}>4.6 · 进阶：双音和声</h3>
          <CollapsibleSection title="什么是双音和声" subtitle="让旋律听起来像两把吉他">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              双音和声：在旋律音的同时，弹一个下方三度音。
              <br /><br />
              <strong>规则：</strong>旋律在E（3级）→ 下方同时弹C（1级）= 三度和声
              <br />
              <strong>效果：</strong>听起来像两把吉他在演奏，丰满度大幅提升
              <br /><br />
              不需要提前想，只要知道「下方三度」这个规则，在地图上自然就能找到。
              在C调里，三度关系是：1-3、2-4、3-5、4-6、5-7、6-1、7-2。
            </p>
          </CollapsibleSection>

          {/* 综合练习 */}
          <h3 className={styles.h3}>4.7 · 综合练习</h3>
          <div className={styles.block}>
            <div className={styles.blockTitle}>C — Am — F — G 加花练习</div>
            <ol className={styles.blockOl}>
              <li>先只用五声音阶游走，不加花，建立基础旋律感</li>
              <li>在 C→Am 切换处，加入「B→A」的下行连接</li>
              <li>在 G→C 切换处，加入「B→C」的导音解决</li>
              <li>逐步在每个切换处都加入对应的加花</li>
              <li>最后，让加花自然融入旋律，不要刻意</li>
            </ol>
          </div>

          {/* 代理和弦变体 */}
          <h3 className={styles.h3}>4-2 · 代理和弦变体：1645 的三种变体</h3>
          <p className={styles.p}>
            代理和弦让同一个进行有不同的情绪色彩。以下是基于共享音关系的四对代理：
          </p>
          <div className={styles.ornamentList}>
            {PROXY_CHORDS.map((proxy, index) => (
              <div key={index} className={styles.ornamentCard}>
                <div className={styles.ornamentHeader}>
                  <div className={styles.ornamentNum}>{index + 1}</div>
                  <div>
                    <div className={styles.ornamentName}>{proxy.original} ↔ {proxy.proxy}</div>
                    <div className={styles.ornamentUsage}>共享音：{proxy.sharedDegrees.join('、')} 级</div>
                  </div>
                </div>
                <div className={styles.ornamentDesc}>{proxy.description}</div>
              </div>
            ))}
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>1645 的三种变体进行</div>
            <ul className={styles.blockList}>
              <li><strong>标准版：</strong>C — Am — F — G</li>
              <li><strong>变体一：</strong>C — Em — F — G（Am 换成 Em，更内敛）</li>
              <li><strong>变体二：</strong>C — Am — Dm — G（F 换成 Dm，251 感更强）</li>
              <li><strong>变体三：</strong>Em — Am — F — G（C 换成 Em，小调开头）</li>
            </ul>
          </div>

          {/* 次属和弦 */}
          <h3 className={styles.h3}>4-3 · 次属和弦：离调的第一步</h3>
          <p className={styles.p}>
            次属和弦是「某个和弦的属和弦」。最常见的是 E7→Am，E7 是 Am 的属七和弦。
            在 1645 进行里，把 G 换成 E7，然后接 Am，就是次属和弦的典型用法。
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>E7 → Am 的离调用法</div>
            <ul className={styles.blockList}>
              <li><strong>E7 的组成音：</strong>E(3级)、G#(升5级)、B(7级)、D(2级)</li>
              <li><strong>G# 是离调音：</strong>它不在 C 调里，制造了「离开 C 调」的感觉</li>
              <li><strong>解决到 Am：</strong>G#→A 的半音上行，解决感极强</li>
              <li><strong>典型进行：</strong>C — E7 — Am — F（在 Am 前用 E7 预示）</li>
            </ul>
          </div>
          <ChordPlayer chordNames={['G', 'Am']} showFunction={false} />

          {/* 即兴心理训练 */}
          <h3 className={styles.h3}>4-4 · 即兴心理训练：三种方法</h3>
          <p className={styles.p}>
            即兴的障碍往往不是技术，是心理。以下三种训练方法专门针对即兴时的心理障碍。
          </p>
          <div className={styles.steps}>
            {[
              {
                num: 1,
                title: '3音限制法',
                desc: '只允许自己用3个音即兴（比如只用1、3、5）。限制越多，创意越多。这个练习会让你发现：音符少不是问题，节奏和动机才是旋律的灵魂。',
              },
              {
                num: 2,
                title: '对话式即兴',
                desc: '把即兴想象成对话：弹一句（Call），停下来（Response的空间），再弹一句回应。不要连续弹，要有停顿。停顿本身就是音乐。',
              },
              {
                num: 3,
                title: '错误接受法',
                desc: '弹错了不要停，把「错音」当成下一句的起点，顺着它继续。这个练习会让你意识到：没有真正的错音，只有没有被接住的音。',
              },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum} style={{ background: 'var(--amber-l)', color: 'var(--amber)' }}>
                  {step.num}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDesc}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <GoalBox label="过关标准" color="amber">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
