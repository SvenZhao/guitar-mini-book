### 吉他自由之路-React重构 ###
## Tasks

- [x] **Phase 1: 项目初始化**
  - [x] 清理现有 Vite 配置文件（删除 Tailwind 相关），重新配置 vite.config.ts
  - [x] 更新 package.json，安装 Mantine v7、react-guitar、Tone.js、React Router v6
  - [x] 创建 vercel.json（SPA 路由重写配置）
  - [x] 创建 src/styles/theme.ts（Mantine 主题，复用原 HTML 配色）
  - [x] 创建 src/styles/global.css

- [x] **Phase 2: 类型与数据层**
  - [x] 创建 src/types/music.ts（TS 类型定义）
  - [x] 创建 src/data/chords.ts（和弦数据）
  - [x] 创建 src/data/scales.ts（音阶/五声音阶数据）
  - [x] 创建 src/data/stages.ts（各阶段教程内容，从 HTML 提取并深化）
  - [x] 创建 src/data/practiceData.ts（每日练习计划数据）

- [x] **Phase 3: 工具函数与 Hooks**
  - [x] 创建 src/utils/musicTheory.ts（音程计算、和弦推导）
  - [x] 创建 src/hooks/useAudio.ts（Tone.js 封装）
  - [x] 创建 src/hooks/useScrollSpy.ts（滚动监听）

- [x] **Phase 4: 布局组件**
  - [x] 创建 src/components/layout/Sidebar.tsx（桌面侧边栏）
  - [x] 创建 src/components/layout/MobileNav.tsx（移动端顶部导航）
  - [x] 创建 src/components/layout/Layout.tsx（整体布局容器）

- [x] **Phase 5: UI 通用组件**
  - [x] 创建 StageCard.tsx
  - [x] 创建 PrincipleBlock.tsx
  - [x] 创建 GoalBox.tsx
  - [x] 创建 ScaleGrid.tsx
  - [x] 创建 ChordProgression.tsx
  - [x] 创建 CollapsibleSection.tsx

- [x] **Phase 6: 交互组件**
  - [x] 创建 src/components/interactive/FretBoard.tsx（交互式指板图）
  - [x] 创建 src/components/interactive/ChordPlayer.tsx（和弦播放器）
  - [x] 创建 src/components/interactive/ScalePlayer.tsx（音阶播放器）

- [x] **Phase 7: 页面**
  - [x] 创建 src/pages/Principle.tsx（核心原则）
  - [x] 创建 src/pages/Stage1.tsx（认音·建立地图，含交互指板）
  - [x] 创建 src/pages/Stage2.tsx（和弦·音程推导，含和弦播放器）
  - [x] 创建 src/pages/Stage3.tsx（旋律·扒歌听音，含五声音阶地图）
  - [x] 创建 src/pages/Stage4.tsx（即兴·加花变化）
  - [x] 创建 src/pages/Stage5.tsx（指弹·三层合一）
  - [x] 创建 src/pages/PracticePlan.tsx（每日练习计划）
  - [x] 创建 src/pages/QuickRef.tsx（快速参考表）

- [x] **Phase 8: 入口与路由**
  - [x] 更新 src/App.tsx（React Router + MantineProvider）
  - [x] 更新 src/main.tsx

- [x] **Phase 9: 验证**
  - [x] npm run build 无报错（✓ built in 6.01s，1743 modules transformed）
  - [x] TypeScript 类型检查零错误（tsc --noEmit 通过）
  - [ ] 本地 dev 验证各页面渲染正常（需用户手动验证）
  - [ ] 移动端（375px）响应式验证（需用户手动验证）
  - [ ] 音频播放功能验证（需用户手动验证）

updateAtTime: 2026/3/23 19:34:58

planId: 4830daee-a64b-4248-8179-b5f2b16ea820