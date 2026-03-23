### 吉他自由之路-内容扩展重修版 ###
## Tasks

- [x] **T1: 类型层扩展**
  - [x] 修改 src/types/music.ts，新增 Cell/MotifVariation/BorrowedChord/ModeApplication/MultiKeyRow 类型，Stage id 扩展到 1-7

- [x] **T2: 数据层扩展**
  - [x] 修改 src/data/stages.ts，新增阶段6/7定义、CELLS数据、PROXY_CHORDS、MOTIF_VARIATIONS、BORROWED_CHORDS、MODE_APPLICATIONS，更新 NAV_ITEMS
  - [x] 修改 src/data/practiceData.ts，扩展 STAGE_PLANS 到7阶段，新增 MULTI_KEY_TABLE
  - [x] 修改 src/data/chords.ts，新增借用和弦数据（Fm/Bb/Ab/Eb）

- [x] **T3: 路由扩展**
  - [x] 修改 src/App.tsx，新增 /stage/6 和 /stage/7 路由

- [x] **T4: 深化现有页面**
  - [x] 修改 src/pages/Principle.tsx，新增去形状化测试、调性/指板/音程基础理论
  - [x] 修改 src/pages/Stage1.tsx，新增CAGED解剖练习、单弦级数详表、同级数多位置
  - [x] 修改 src/pages/Stage2.tsx，新增和弦内音透视、G7双向引力、代理和弦
  - [x] 修改 src/pages/Stage3.tsx，新增Cell练习体系、旋律+低音分工
  - [x] 修改 src/pages/Stage4.tsx，新增代理和弦变体、次属和弦、即兴心理训练
  - [x] 修改 src/pages/Stage5.tsx，新增声部进行、双音旋律

- [x] **T5: 新建阶段6页面**
  - [x] 创建 src/pages/Stage6.tsx（节奏·多调：节奏内化/造句/多调速查/调式应用）

- [x] **T6: 新建阶段7页面**
  - [x] 创建 src/pages/Stage7.tsx（乐句美学：动机发展/弧线/Call&Response/录音自评/借用和弦/终极标准）

- [x] **T7: 扩展参考页面**
  - [x] 修改 src/pages/PracticePlan.tsx，更新通用结构和7阶段计划
  - [x] 修改 src/pages/QuickRef.tsx，新增借用和弦/调式色彩/多调1645三张速查表

- [x] **T8: 验证**
  - [x] tsc --noEmit 零错误
  - [x] vite build 成功（5.15s）


updateAtTime: 2026/3/23 20:03:03

planId: 4830daee-a64b-4248-8179-b5f2b16ea820