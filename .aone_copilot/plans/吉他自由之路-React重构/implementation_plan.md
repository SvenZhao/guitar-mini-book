### 吉他自由之路-React重构 ###
将单文件 HTML 教程迁移到 Vite + React 项目，使用 Mantine 组件库，新增交互式指板图（react-guitar）和音频播放（Tone.js），深化教程内容体系，支持响应式移动端，部署到 Vercel。

# 吉他自由之路 — React 重构与内容深化

## 背景

当前项目是一个 1982 行的单体 HTML 文件，CSS/JS/内容全部混合。目标是迁移到 Vite + React + Mantine，拆分为可维护的模块，新增交互式指板图和音频播放，深化教程内容体系，兼容移动端，部署到 Vercel。

## 技术选型

| 需求 | 方案 |
|------|------|
| 框架 | Vite + React 18 + TypeScript |
| UI 组件库 | Mantine v7（非 Tailwind，内置侧边栏/卡片/折叠面板/表格） |
| 指板交互 | react-guitar |
| 音频播放 | Tone.js（吉他音色合成） |
| 路由 | React Router v6 |
| 部署 | Vercel（静态站点） |

## 目录结构

```
src/
  components/
    layout/
      Sidebar.tsx          # 侧边栏导航（桌面）
      MobileNav.tsx        # 顶部导航（移动端）
      Layout.tsx           # 整体布局容器
    ui/
      StageCard.tsx        # 阶段卡片
      PrincipleBlock.tsx   # 原则高亮块
      GoalBox.tsx          # 目标框
      ScaleGrid.tsx        # 音阶网格
      ChordProgression.tsx # 和弦进行展示
      CollapsibleSection.tsx # 折叠面板
    interactive/
      FretBoard.tsx        # 交互式指板图（react-guitar）
      ChordPlayer.tsx      # 和弦音频播放器（Tone.js）
      ScalePlayer.tsx      # 音阶音频播放器
  pages/
    Principle.tsx          # 核心原则页
    Stage1.tsx             # 阶段1：认音·建立地图
    Stage2.tsx             # 阶段2：和弦·音程推导
    Stage3.tsx             # 阶段3：旋律·扒歌听音
    Stage4.tsx             # 阶段4：即兴·加花变化
    Stage5.tsx             # 阶段5：指弹·三层合一
    PracticePlan.tsx       # 每日练习计划
    QuickRef.tsx           # 快速参考表
  data/
    stages.ts              # 各阶段内容数据
    chords.ts              # 和弦数据（音名/级数/指法）
    scales.ts              # 音阶数据
    practiceData.ts        # 练习计划数据
  hooks/
    useAudio.ts            # Tone.js 音频 hook
    useScrollSpy.ts        # 滚动监听导航高亮
  types/
    music.ts               # 音乐相关 TS 类型
  utils/
    musicTheory.ts         # 音程计算工具函数
  styles/
    theme.ts               # Mantine 主题配置（复用原 HTML 配色）
    global.css             # 全局样式
  App.tsx
  main.tsx
```

## 内容深化方向

> [!IMPORTANT]
> 原 HTML 教程逻辑清晰，但各阶段内容深度不均。重构时需在以下方向深化：

### 阶段1（认音）深化
- 增加**交互式指板图**：点击任意品格，显示该音的级数、音名、在 C 调中的位置
- 增加**单弦认音练习**：6 根弦逐一展示，点击品格播放音频
- 补充「为什么要用级数而不是音名」的详细解释

### 阶段2（和弦）深化
- 增加**和弦推导计算器**：输入根音，自动展示大三和弦/小三和弦的三个音在指板上的位置
- 增加**和弦音频播放**：点击和弦名称，播放该和弦的吉他音色
- 补充更多和弦类型：七和弦、挂留和弦的推导逻辑

### 阶段3（旋律）深化
- 增加**五声音阶地图**：交互式指板，高亮显示 C 调五声音阶的所有位置
- 增加**扒歌练习引导**：提供 3-5 首适合初学者扒的歌曲旋律片段（级数标注）
- 补充「听音训练」方法论

### 阶段4（即兴）深化
- 增加**加花动作演示**：每个加花技巧配合指板图高亮显示张力音→目标音的路径
- 增加**251 进行练习**：交互式展示 Dm-G-C 的和弦内音关系

### 阶段5（指弹）深化
- 增加**三层分解练习**：低音层/和声层/旋律层分别可以独立播放，再合并
- 补充更多指弹编曲示例

## 响应式方案

- **桌面（≥768px）**：左侧固定 240px 侧边栏 + 右侧内容区（与原 HTML 一致）
- **移动端（<768px）**：顶部 sticky 导航栏，汉堡菜单展开章节列表，内容区全宽

## Vercel 部署配置

- 根目录添加 `vercel.json`，配置 SPA 路由重写
- `vite.config.ts` 配置 `base: '/'`

## 拟保留的原 HTML 设计

- 配色系统（ink/paper/blue/purple/teal/amber/green/coral）完整迁移到 Mantine theme
- 字体：Noto Serif SC + Noto Sans SC + JetBrains Mono
- 侧边栏暗色风格
- Hero 区域设计

## Proposed Changes

---

### 项目初始化

#### [MODIFY] [package.json](file:///Users/sven/code/guitar/package.json)
重新初始化，添加 React、Mantine、react-guitar、Tone.js 等依赖

#### [NEW] [vercel.json](file:///Users/sven/code/guitar/vercel.json)
Vercel SPA 路由配置

---

### 数据层

#### [NEW] [stages.ts](file:///Users/sven/code/guitar/src/data/stages.ts)
各阶段教程内容数据（从 HTML 提取并深化）

#### [NEW] [chords.ts](file:///Users/sven/code/guitar/src/data/chords.ts)
和弦数据：音名、级数、指板位置、Tone.js 频率

#### [NEW] [scales.ts](file:///Users/sven/code/guitar/src/data/scales.ts)
音阶数据：C 调音阶、五声音阶各弦品位映射

#### [NEW] [practiceData.ts](file:///Users/sven/code/guitar/src/data/practiceData.ts)
每日练习计划数据

#### [NEW] [music.ts](file:///Users/sven/code/guitar/src/types/music.ts)
TypeScript 类型定义

---

### 工具函数

#### [NEW] [musicTheory.ts](file:///Users/sven/code/guitar/src/utils/musicTheory.ts)
音程计算、和弦推导工具函数

---

### Hooks

#### [NEW] [useAudio.ts](file:///Users/sven/code/guitar/src/hooks/useAudio.ts)
Tone.js 封装：播放单音、和弦、音阶

#### [NEW] [useScrollSpy.ts](file:///Users/sven/code/guitar/src/hooks/useScrollSpy.ts)
滚动监听，更新导航高亮状态

---

### 主题与样式

#### [NEW] [theme.ts](file:///Users/sven/code/guitar/src/styles/theme.ts)
Mantine 主题配置，复用原 HTML 配色

#### [NEW] [global.css](file:///Users/sven/code/guitar/src/styles/global.css)
全局基础样式

---

### 布局组件

#### [NEW] [Layout.tsx](file:///Users/sven/code/guitar/src/components/layout/Layout.tsx)
整体布局容器，响应式切换侧边栏/顶部导航

#### [NEW] [Sidebar.tsx](file:///Users/sven/code/guitar/src/components/layout/Sidebar.tsx)
桌面侧边栏导航

#### [NEW] [MobileNav.tsx](file:///Users/sven/code/guitar/src/components/layout/MobileNav.tsx)
移动端顶部导航（汉堡菜单）

---

### UI 通用组件

#### [NEW] [StageCard.tsx](file:///Users/sven/code/guitar/src/components/ui/StageCard.tsx)
#### [NEW] [PrincipleBlock.tsx](file:///Users/sven/code/guitar/src/components/ui/PrincipleBlock.tsx)
#### [NEW] [GoalBox.tsx](file:///Users/sven/code/guitar/src/components/ui/GoalBox.tsx)
#### [NEW] [ScaleGrid.tsx](file:///Users/sven/code/guitar/src/components/ui/ScaleGrid.tsx)
#### [NEW] [ChordProgression.tsx](file:///Users/sven/code/guitar/src/components/ui/ChordProgression.tsx)
#### [NEW] [CollapsibleSection.tsx](file:///Users/sven/code/guitar/src/components/ui/CollapsibleSection.tsx)

---

### 交互组件

#### [NEW] [FretBoard.tsx](file:///Users/sven/code/guitar/src/components/interactive/FretBoard.tsx)
交互式指板图：点击品格显示音名/级数，高亮音阶/和弦

#### [NEW] [ChordPlayer.tsx](file:///Users/sven/code/guitar/src/components/interactive/ChordPlayer.tsx)
和弦播放器：展示和弦图 + 点击播放音频

#### [NEW] [ScalePlayer.tsx](file:///Users/sven/code/guitar/src/components/interactive/ScalePlayer.tsx)
音阶播放器：高亮指板位置 + 逐音播放

---

### 页面

#### [NEW] [Principle.tsx](file:///Users/sven/code/guitar/src/pages/Principle.tsx)
#### [NEW] [Stage1.tsx](file:///Users/sven/code/guitar/src/pages/Stage1.tsx)
#### [NEW] [Stage2.tsx](file:///Users/sven/code/guitar/src/pages/Stage2.tsx)
#### [NEW] [Stage3.tsx](file:///Users/sven/code/guitar/src/pages/Stage3.tsx)
#### [NEW] [Stage4.tsx](file:///Users/sven/code/guitar/src/pages/Stage4.tsx)
#### [NEW] [Stage5.tsx](file:///Users/sven/code/guitar/src/pages/Stage5.tsx)
#### [NEW] [PracticePlan.tsx](file:///Users/sven/code/guitar/src/pages/PracticePlan.tsx)
#### [NEW] [QuickRef.tsx](file:///Users/sven/code/guitar/src/pages/QuickRef.tsx)

---

### 入口

#### [MODIFY] [App.tsx](file:///Users/sven/code/guitar/src/App.tsx)
配置 React Router，MantineProvider 包裹

#### [MODIFY] [main.tsx](file:///Users/sven/code/guitar/src/main.tsx)
入口文件

## Verification Plan

### Automated Tests
```bash
# 安装依赖
npm install

# 本地开发验证
npm run dev

# 构建验证
npm run build
npm run preview
```

### Manual Verification
- 桌面端：侧边栏固定，各章节内容完整，点击指板有音频反馈
- 移动端（375px）：顶部导航，汉堡菜单可用，内容不溢出
- Vercel 部署后路由刷新不 404


updateAtTime: 2026/3/23 19:34:58

planId: 4830daee-a64b-4248-8179-b5f2b16ea820