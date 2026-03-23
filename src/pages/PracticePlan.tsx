/**
 * PracticePlan 页面 — 每日练习计划
 * 职责：展示每日30分钟练习结构和七个阶段重点
 * 依赖：UI组件、数据层
 */
import { CollapsibleSection } from '@/components/ui/CollapsibleSection'
import { PrincipleBlock } from '@/components/ui/PrincipleBlock'
import { DAILY_PRACTICE_BASE, STAGE_PLANS, PRACTICE_PRINCIPLES } from '@/data/practiceData'
import styles from './Page.module.css'

/**
 * PracticePlan 页面
 * 每日练习计划：30分钟结构 + 各阶段重点
 */
export function PracticePlan() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <section className={styles.section} id="practice-plan">
          <div className={styles.sectionHeader}>
            <div className={styles.stageNum} style={{ background: 'var(--teal-l)', color: 'var(--teal)' }}>▸</div>
            <div>
              <h2 className={styles.sectionTitle}>每日练习计划</h2>
              <div className={styles.sectionSub}>30分钟 · 七个阶段都用这个结构</div>
            </div>
          </div>

          <p className={styles.p}>
            不需要每天练很久。<strong>30分钟出声音 &gt; 2小时手指操</strong>。
            关键是每次都要有声音进耳朵。下面是每个阶段的日常练习内容。
          </p>

          {/* 核心原则 */}
          <PrincipleBlock title="练习核心原则" color="teal">
            {PRACTICE_PRINCIPLES.map((p) => (
              <div key={p.title} style={{ marginBottom: '8px' }}>
                <strong>{p.title}：</strong>{p.content}
              </div>
            ))}
          </PrincipleBlock>

          {/* 每日30分钟结构 */}
          <h3 className={styles.h3}>每日30分钟结构（通用）</h3>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>时间</th>
                  <th>内容</th>
                  <th>做法</th>
                  <th>关键点</th>
                </tr>
              </thead>
              <tbody>
                {DAILY_PRACTICE_BASE.map((item, index) => (
                  <tr key={index}>
                    <td className={styles.tdTime}>{item.duration}分钟</td>
                    <td><strong>{item.title}</strong></td>
                    <td>{item.method}</td>
                    <td>{item.keyPoint}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 各阶段重点 */}
          <h3 className={styles.h3}>各阶段重点调整</h3>

          <div className={styles.twoCol}>
            {STAGE_PLANS.slice(0, 2).map((plan) => (
              <CollapsibleSection
                key={plan.stages}
                title={`${plan.stages} 重点`}
                subtitle={plan.focus}
                titleColor={plan.stages.includes('1') ? 'var(--blue)' : 'var(--teal)'}
              >
                <ul style={{ fontSize: '13px', color: 'var(--ink2)', listStyle: 'none', padding: 0 }}>
                  {plan.adjustments.map((adj, i) => (
                    <li key={i} style={{ padding: '4px 0' }}>• {adj}</li>
                  ))}
                </ul>
              </CollapsibleSection>
            ))}
          </div>

          {STAGE_PLANS.slice(2).map((plan) => (
            <CollapsibleSection
              key={plan.stages}
              title={`${plan.stages} 重点`}
              subtitle={plan.focus}
              titleColor="var(--green)"
            >
              <ul style={{ fontSize: '13px', color: 'var(--ink2)', listStyle: 'none', padding: 0 }}>
                {plan.adjustments.map((adj, i) => (
                  <li key={i} style={{ padding: '4px 0' }}>• {adj}</li>
                ))}
              </ul>
            </CollapsibleSection>
          ))}

          {/* 核心提醒 */}
          <div className={styles.principle} style={{ marginTop: '20px' }}>
            <div className={styles.principleTitle}>核心提醒</div>
            <p className={styles.p} style={{ color: 'var(--purple)', marginBottom: 0 }}>
              宁愿3个音弹出情绪，也不要7个音弹成练习曲。
              <strong style={{ color: 'var(--ink)' }}> Miles Davis 的 solo 里有大量只用2-3个音反复的乐句</strong>
              ——音少不是问题，无情绪才是问题。每次练习追求的不是「弹了多少音」，而是「听进去了多少」。
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
