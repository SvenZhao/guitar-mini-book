/**
 * Stage3 页面 — 旋律·扒歌听音
 * 职责：阶段3教程内容，含五声音阶地图、Cell练习体系和扒歌练习引导
 * 依赖：UI组件、交互组件、数据层
 */
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { GoalBox } from '@/components/ui/GoalBox'
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'
import { FretBoard } from '@/components/interactive/FretBoard'
import { ScalePlayer } from '@/components/interactive/ScalePlayer'
import { STAGES, CELLS } from '@/data/stages'
import { RECOMMENDED_SONGS } from '@/data/practiceData'
import styles from './Page.module.css'

const stage = STAGES[2]

/**
 * Stage3 页面
 * 阶段3：旋律·扒歌听音
 */
export function Stage3() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="stage3">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>3</div>
            <div>
              <h2 className={styles.sectionTitle}>{stage.title} · {stage.subtitle}</h2>
              <div className={styles.sectionSub}>{stage.goal}</div>
            </div>
          </div>

          <PrincipleBlock title="阶段核心" color="teal">
            {stage.principle}
          </PrincipleBlock>

          {/* 五声音阶 */}
          <h3 className={styles.h3}>3.1 · 五声音阶：旋律的安全地带</h3>
          <p className={styles.p}>
            C调自然大调有7个音，但其中有两个音（4级F和7级B）在和弦切换时容易产生不和谐感。
            去掉这两个音，剩下的5个音（1 2 3 5 6）就是<strong>五声音阶</strong>。
          </p>
          <p className={styles.p}>
            五声音阶的特点：<strong>在任何1645和弦上，这5个音都好听</strong>。
            不需要想「现在是什么和弦，我该弹什么音」，只要在五声音阶上游走，就不会出错。
            这是即兴的起点。
          </p>

          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--paper2)', borderColor: 'var(--border)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--ink)' }}>C调自然大调（7音）</div>
              <div className={styles.noteRow}>
                {['1(C)', '2(D)', '3(E)', '4(F)', '5(G)', '6(A)', '7(B)'].map((n, i) => (
                  <span
                    key={i}
                    className={styles.notePill}
                    style={
                      i === 3 || i === 6
                        ? { background: 'var(--coral-l)', color: 'var(--coral)', opacity: 0.5, textDecoration: 'line-through' }
                        : { background: 'var(--teal-l)', color: 'var(--teal)' }
                    }
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>C调五声音阶（5音）</div>
              <div className={styles.noteRow}>
                {['1(C)', '2(D)', '3(E)', '5(G)', '6(A)'].map((n, i) => (
                  <span key={i} className={styles.notePill} style={{ background: 'var(--teal)', color: '#fff' }}>
                    {n}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--teal)', marginTop: '8px', marginBottom: 0 }}>
                去掉4级(F)和7级(B)，剩下的5个音在任何1645和弦上都好听
              </p>
            </div>
          </div>

          {/* 五声音阶指板地图 */}
          <h3 className={styles.h3}>3.2 · 五声音阶指板地图</h3>
          <p className={styles.p}>
            下面的指板高亮了C调五声音阶在整个指板上的位置。
            这就是你即兴的「安全区」。<strong>点击任意音符可以听到音高。</strong>
          </p>
          <FretBoard highlightMode="pentatonic" fretRange={[0, 12]} playable={true} />

          {/* 单弦五声练习 */}
          <h3 className={styles.h3}>3.3 · 单弦五声练习</h3>
          <p className={styles.p}>
            先在单根弦上熟悉五声音阶的位置。选择一根弦，点击五声音阶的音符（高亮显示），
            大声说出级数，然后顺序播放整根弦的音阶。
          </p>
          <ScalePlayer mode="single-string" defaultStringIndex={4} />

          {/* 扒歌方法 */}
          <h3 className={styles.h3}>3.4 · 扒歌：用耳朵找音</h3>
          <p className={styles.p}>
            扒歌是建立音高感的最有效方法。不是看谱，是用耳朵找音。
            步骤：哼出一句旋律 → 在吉他上找到第一个音 → 确认它是几级 → 找下一个音。
          </p>

          <div className={styles.block}>
            <div className={styles.blockTitle}>扒歌步骤</div>
            <ol className={styles.blockOl}>
              <li>选一首你会唱的歌，只扒副歌的第一句</li>
              <li>哼出这一句，记住第一个音的音高</li>
              <li>在吉他上找这个音（从5弦3品的C开始试）</li>
              <li>找到后，说出它是几级</li>
              <li>哼下一个音，判断它比上一个音高还是低，高几个音</li>
              <li>在指板上移动相应的距离，找到下一个音</li>
              <li>每个音都要说出级数，不只是找到音高</li>
            </ol>
          </div>

          <div className={styles.block}>
            <div className={styles.blockTitle}>听音训练：音程感知</div>
            <p className={styles.blockText}>
              扒歌的核心能力是「音程感知」——听到两个音，能判断它们相差几个半音。
              练习方法：
            </p>
            <ul className={styles.blockList}>
              <li>每天弹两个音，判断它们的音程关系（大二度、小三度、大三度...）</li>
              <li>用「参照曲」记忆音程：大二度=「小星星」开头，纯四度=「婚礼进行曲」</li>
              <li>扒歌时，先判断音程方向（上行/下行），再判断距离</li>
            </ul>
          </div>

          {/* 推荐扒歌曲目 */}
          <h3 className={styles.h3}>3.5 · 推荐扒歌曲目</h3>
          <p className={styles.p}>以下歌曲旋律简单，级数清晰，适合初学者扒歌练习。</p>

          <div className={styles.songList}>
            {RECOMMENDED_SONGS.map((song) => (
              <div key={song.title} className={styles.songCard}>
                <div className={styles.songHeader}>
                  <div>
                    <div className={styles.songTitle}>{song.title}</div>
                    <div className={styles.songArtist}>{song.artist}</div>
                  </div>
                  <div className={styles.songMeta}>
                    <span className={styles.songKey}>{song.key}</span>
                    <span className={styles.songDifficulty}>{song.difficulty}</span>
                  </div>
                </div>
                <div className={styles.songProgression}>{song.progression}</div>
                <div className={styles.songDesc}>{song.description}</div>
                <div className={styles.songHint}>
                  <span className={styles.songHintLabel}>旋律提示</span>
                  {song.melodyHint}
                </div>
              </div>
            ))}
          </div>

          {/* 游走练习 */}
          <h3 className={styles.h3}>3.6 · 五声游走练习</h3>
          <p className={styles.p}>
            扒歌之外，每天花10分钟在五声音阶上「游走」：对着 C—Am—F—G 的循环，
            在五声音阶上即兴弹旋律。不追速度，追「听着弹」的状态。
          </p>

          <CollapsibleSection title="游走的具体方法" subtitle="如何开始即兴" defaultOpen={true}>
            <ul style={{ fontSize: '14px', color: 'var(--ink2)', lineHeight: '1.8', listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '4px 0' }}>• 先只用1、3、5三个音游走，感受它们在和弦上的稳定感</li>
              <li style={{ padding: '4px 0' }}>• 加入2、6两个音，感受它们的流动感</li>
              <li style={{ padding: '4px 0' }}>• 在和弦切换的地方，尝试落在新和弦的根音上</li>
              <li style={{ padding: '4px 0' }}>• 不要追速度，慢到能听到每个音</li>
              <li style={{ padding: '4px 0' }}>• 闭上眼睛弹，用耳朵引导手指</li>
            </ul>
          </CollapsibleSection>

          {/* Cell 练习体系 */}
          <h3 className={styles.h3}>3-4 · Cell 练习体系：六种核心旋律单元</h3>
          <p className={styles.p}>
            Cell 是最小的旋律单元，2-3个音组成一个有方向感的动作。
            掌握这六种 Cell，你就有了六种「旋律词汇」，可以在即兴中随时调用。
          </p>
          <div className={styles.ornamentList}>
            {CELLS.map((cell, index) => (
              <div key={index} className={styles.ornamentCard}>
                <div className={styles.ornamentHeader}>
                  <div className={styles.ornamentNum}>{index + 1}</div>
                  <div>
                    <div className={styles.ornamentName}>{cell.name}</div>
                    <div className={styles.ornamentUsage}>{cell.usage}</div>
                  </div>
                  <div className={styles.ornamentArrow}>
                    {cell.degrees.map((d, i) => (
                      <span key={i}>
                        <span className={styles.ornamentNote} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>
                          {d}级({cell.notes[i]})
                        </span>
                        {i < cell.degrees.length - 1 && <span className={styles.ornamentDir}>→</span>}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={styles.ornamentDesc}>{cell.description}</div>
              </div>
            ))}
          </div>

          {/* 旋律+低音分工 */}
          <h3 className={styles.h3}>3-5 · 旋律 + 低音：两轨分工</h3>
          <p className={styles.p}>
            在扒歌和即兴时，可以把吉他的声部分成两个轨道：
          </p>
          <div className={styles.twoCol}>
            <div className={styles.colCard} style={{ background: 'var(--blue-l)', borderColor: 'var(--blue-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--blue)' }}>拇指轨道（低音）</div>
              <ul className={styles.colList}>
                <li>拨弦：4、5、6弦</li>
                <li>内容：和弦根音，每拍一次</li>
                <li>职责：节奏锚点，保持稳定</li>
                <li>要求：不管上面发生什么，节奏不能乱</li>
              </ul>
            </div>
            <div className={styles.colCard} style={{ background: 'var(--teal-l)', borderColor: 'var(--teal-m)' }}>
              <div className={styles.colTitle} style={{ color: 'var(--teal)' }}>食指轨道（旋律）</div>
              <ul className={styles.colList}>
                <li>拨弦：1、2、3弦</li>
                <li>内容：五声音阶游走或扒出的旋律</li>
                <li>职责：旋律线条，自由度最高</li>
                <li>要求：用耳朵引导，不追速度</li>
              </ul>
            </div>
          </div>
          <div className={styles.block}>
            <div className={styles.blockTitle}>练习方法</div>
            <p className={styles.blockText}>
              先只练拇指轨道，确认低音稳定。再加食指轨道，从只弹一个音开始，
              逐步增加旋律的复杂度。两轨分工建立后，就是指弹的雏形。
            </p>
          </div>

          <GoalBox label="过关标准" color="teal">
            {stage.milestone}
          </GoalBox>
        </section>
      </div>
    </div>
  )
}
