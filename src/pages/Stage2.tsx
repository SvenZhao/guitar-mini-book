/**
 * Stage2 页面 — 和弦·音程推导
 * 职责：阶段2教程内容，含和弦推导计算器和音频播放
 * 依赖：UI组件、交互组件、数据层
 */
import { useState } from 'react'
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { ChordProgression } from '@/components/ui/ChordProgression'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'
import { ChordPlayer } from '@/components/interactive/ChordPlayer'
import { FretBoard } from '@/components/interactive/FretBoard'
import { STAGES } from '@/data/stages'
import { CHORDS, PROGRESSION_1645, PROGRESSION_251 } from '@/data/chords'
import { getMajorChordNotes, getMinorChordNotes } from '@/utils/musicTheory'
import type { NoteName } from '@/types/music'
import styles from './Page.module.css'

const stage = STAGES[1]

/** 可选根音 */
const ROOT_NOTES: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

/**
 * 和弦推导计算器组件
 */
function ChordDerivator() {
  const [root, setRoot] = useState<NoteName>('C')
  const [chordType, setChordType] = useState<'major' | 'minor'>('major')

  const notes = chordType === 'major' ? getMajorChordNotes(root) : getMinorChordNotes(root)
  const chordName = `${root}${chordType === 'minor' ? 'm' : ''}`

  return (
    <div className={styles.derivator}>
      <div className={styles.derivatorTitle}>和弦推导计算器</div>

      {/* 根音选择 */}
      <div className={styles.derivatorRow}>
        <span className={styles.derivatorLabel}>根音：</span>
        <div className={styles.noteButtons}>
          {ROOT_NOTES.map((note) => (
            <button
              key={note}
              className={`${styles.noteBtn} ${root === note ? styles.noteBtnActive : ''}`}
              onClick={() => setRoot(note)}
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      {/* 和弦类型 */}
      <div className={styles.derivatorRow}>
        <span className={styles.derivatorLabel}>类型：</span>
        <div className={styles.typeButtons}>
          <button
            className={`${styles.typeBtn} ${chordType === 'major' ? styles.typeBtnActive : ''}`}
            onClick={() => setChordType('major')}
          >
            大三和弦（根音 + 4品 + 7品）
          </button>
          <button
            className={`${styles.typeBtn} ${chordType === 'minor' ? styles.typeBtnActive : ''}`}
            onClick={() => setChordType('minor')}
          >
            小三和弦（根音 + 3品 + 7品）
          </button>
        </div>
      </div>

      {/* 推导结果 */}
      <div className={styles.derivatorResult}>
        <div className={styles.resultChordName}>{chordName}</div>
        <div className={styles.resultFormula}>
          {chordType === 'major'
            ? `根音(${notes[0]}) + 大三度(${notes[1]}) + 纯五度(${notes[2]})`
            : `根音(${notes[0]}) + 小三度(${notes[1]}) + 纯五度(${notes[2]})`}
        </div>
        <div className={styles.resultNotes}>
          {notes.map((note, i) => (
            <span key={i} className={styles.resultNote}>
              <span className={styles.resultNoteName}>{note}</span>
              <span className={styles.resultNoteLabel}>{['根音', '三音', '五音'][i]}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Stage2 页面
 * 阶段2：和弦·音程推导
 */
export function Stage2() {
  const chords1645 = PROGRESSION_1645.map((name) => {
    const chord = CHORDS[name]
    return { name, degree: chord?.romanNumeral ?? '', notes: chord?.notes.join('-') }
  })

  const chords251 = PROGRESSION_251.map((name) => {
    const chord = CHORDS[name]
    return { name, degree: chord?.romanNumeral ?? '', notes: chord?.notes.join('-') }
  })

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage2">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--purple-l)', color: 'var(--purple)' }}>2</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="purple">
            {stage.principle}
          </PrincipleBlock>

          {/* 音程公式 */}
          <h3 className={styles.h3}>2.1 · 音程公式：和弦的本质</h3>
          <p className={styles.p}>
            和弦不是形状，是音程的叠加。只要记住两个公式，就能推导出任何大三和弦和小三和弦。
          </p>

          <div className={styles.twoCol}>
            <div className={styles.formulaBox}>
              <div className={styles.formulaTitle}>大三和弦公式</div>
              <div className={styles.formulaLine}>
                <span className={styles.formulaNode}>根音</span>
                <span className={styles.formulaArrow}>+4品→</span>
                <span className={styles.formulaNode}>三音</span>
                <span className={styles.formulaArrow}>+3品→</span>
                <span className={styles.formulaNode}>五音</span>
              </div>
              <div className={styles.formulaExample}>C大三：C → E → G</div>
            </div>
            <div className={styles.formulaBox}>
              <div className={styles.formulaTitle}>小三和弦公式</div>
              <div className={styles.formulaLine}>
                <span className={styles.formulaNode}>根音</span>
                <span className={styles.formulaArrow}>+3品→</span>
                <span className={styles.formulaNode}>三音</span>
                <span className={styles.formulaArrow}>+4品→</span>
                <span className={styles.formulaNode}>五音</span>
              </div>
              <div className={styles.formulaExample}>Am小三：A → C → E</div>
            </div>
          </div>

          {/* 推导计算器 */}
          <h3 className={styles.h3}>2.2 · 和弦推导计算器</h3>
          <p className={styles.p}>选择根音和和弦类型，自动推导出三个组成音。练习：先自己推导，再用计算器验证。</p>
          <ChordDerivator />

          {/* 1645 进行 */}
          <h3 className={styles.h3}>2.3 · 1645 和弦进行</h3>
          <p className={styles.p}>
            C调的 1645 进行（C — Am — F — G）是流行音乐最常用的和弦进行。
            这四个和弦覆盖了C调的大部分音符，是即兴和指弹的基础。
            <strong>点击和弦卡片可以播放音频。</strong>
          </p>

          <ChordProgression chords={chords1645} />
          <ChordPlayer chordNames={PROGRESSION_1645} showFunction={true} />

          {/* 指板上的和弦音 */}
          <h3 className={styles.h3}>2.4 · 在指板上找和弦音</h3>
          <p className={styles.p}>
            下面的指板高亮了 C 调音阶的所有音符。和弦的三个音（1-3-5 或 6-1-3）都在这张地图上。
            练习：找到 C 和弦的三个音（C、E、G）在指板上的所有位置。
          </p>
          <FretBoard highlightMode="scale" fretRange={[0, 7]} playable={true} />

          {/* 251 进行 */}
          <h3 className={styles.h3}>2.5 · 251 进行：最强的和声运动</h3>
          <p className={styles.p}>
            251（Dm — G — C）是爵士和流行音乐中最重要的和声进行。
            它的力量来自：2级→5级→1级，每一步都有强烈的方向感，最终解决到1级。
          </p>
          <ChordProgression chords={chords251} />
          <ChordPlayer chordNames={PROGRESSION_251} showFunction={true} />

          <div className={styles.block}>
            <div className={styles.blockTitle}>251 的实际应用</div>
            <p className={styles.blockText}>
              在 1645 进行里，把 F（4级）换成 Dm（2级），就得到了含 251 的进行：
              <strong> C — Am — Dm — G — C</strong>。
              这个进行比纯 1645 更有层次感，是很多流行歌曲的实际用法。
            </p>
          </div>

          {/* 和弦内音透视 */}
          <h3 className={styles.h3}>2.4 · 和弦内音透视：1645 共享音分析</h3>
          <p className={styles.p}>
            1645 四个和弦之间有大量共享音，这就是为什么它们听起来如此流畅。
            理解共享音，能让你在和弦切换时找到最自然的旋律连接。
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>共享音关系</div>
            <ul className={styles.blockList}>
              <li><strong>C（1-3-5）和 Am（6-1-3）：</strong>共享 1级(C) 和 3级(E)，情感最近，互换最自然</li>
              <li><strong>C（1-3-5）和 Em（3-5-7）：</strong>共享 3级(E) 和 5级(G)，Em 是 C 的内敛版</li>
              <li><strong>F（4-6-1）和 Dm（2-4-6）：</strong>共享 4级(F) 和 6级(A)，Dm 是 F 的小调版</li>
              <li><strong>Am（6-1-3）和 C（1-3-5）：</strong>共享 1级和 3级，旋律可以不动，和弦已经换了</li>
            </ul>
          </div>

          {/* G7 双向引力 */}
          <h3 className={styles.h3}>2.5 · 属七和弦 G7：双向半音引力</h3>
          <p className={styles.p}>
            G7（G-B-D-F）比 G 多了一个 F（4级）。这个 F 制造了双向引力：
          </p>
          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--coral-l)', borderColor: 'var(--coral)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--coral)' }}>7级(B) 上行引力</div>
              <p style={{ fontSize: '14px', color: 'var(--ink2)', margin: 0 }}>
                B → C（半音上行）<br />
                7级是最强导音，强烈想解决到1级
              </p>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>4级(F) 下行引力</div>
              <p style={{ fontSize: '14px', color: 'var(--ink2)', margin: 0 }}>
                F → E（半音下行）<br />
                4级想解决到3级，向下半音
              </p>
            </div>
          </div>
          <div className={styles.ruleCallout} style={{ marginTop: '12px' }}>
            <div className={styles.rcTitle}>G7 → C 的解决</div>
            <div className={styles.rcText}>
              B上行到C，F下行到E，两个声部同时解决，这就是 G7→C 比 G→C 更有力的原因。
            </div>
          </div>
          <ChordPlayer chordNames={['G7', 'C']} showFunction={true} />

          {/* 代理和弦 */}
          <h3 className={styles.h3}>2.6 · 代理和弦：1645 的三种变体</h3>
          <p className={styles.p}>
            代理和弦是用共享音最多的和弦替换原和弦，改变色彩但保持和声功能。
          </p>
          <div className={styles.block}>
            <div className={styles.blockTitle}>四对代理关系</div>
            <ul className={styles.blockList}>
              <li><strong>C ↔ Am：</strong>共享 1、3 两个音，最常见的代理，情感从明亮变忧郁</li>
              <li><strong>C ↔ Em：</strong>共享 3、5 两个音，Em 更内敛，情绪更收敛</li>
              <li><strong>F ↔ Dm：</strong>共享 4、6 两个音，Dm 比 F 更暗，有小调色彩</li>
              <li><strong>G ↔ Em：</strong>共享 5、7 两个音，Em 可以替代 G，但张力弱一些</li>
            </ul>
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

          {/* 进阶：七和弦 */}
          <h3 className={styles.h3}>2.7 · 进阶：七和弦</h3>
          <CollapsibleSection title="大七和弦（maj7）" subtitle="比大三和弦更柔和梦幻">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              <strong>公式：</strong>大三和弦 + 大七度（再加11品）<br />
              <strong>Cmaj7：</strong>C + E + G + B<br />
              <strong>听感：</strong>比C和弦更柔和、更梦幻，常用在歌曲的开头或结尾<br />
              <strong>用法：</strong>把进行里的C换成Cmaj7，立刻有不同的感觉
            </p>
            <ChordPlayer chordNames={['Cmaj7', 'Fmaj7']} />
          </CollapsibleSection>

          <CollapsibleSection title="属七和弦（7）" subtitle="比属和弦张力更强">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              <strong>公式：</strong>大三和弦 + 小七度（再加10品）<br />
              <strong>G7：</strong>G + B + D + F<br />
              <strong>听感：</strong>比G和弦张力更强，解决到C的感觉更有力<br />
              <strong>用法：</strong>在G→C的地方用G7，解决感更强烈
            </p>
            <ChordPlayer chordNames={['G7']} />
          </CollapsibleSection>

          <CollapsibleSection title="挂留和弦（sus）" subtitle="悬浮感，常接同根音和弦解决">
            <p style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8' }}>
              <strong>Gsus4：</strong>G + C + D（把三音B换成四音C）<br />
              <strong>听感：</strong>悬浮、期待，没有大小调的色彩<br />
              <strong>用法：</strong>Gsus4 → G → C，制造悬念再解决
            </p>
            <ChordPlayer chordNames={['Gsus4', 'G']} />
          </CollapsibleSection>

          <GoalBox label="过关标准" color="purple">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
