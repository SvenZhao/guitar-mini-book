### 吉他自由之路-内容扩展重修版 ###
按照重修版教程（v2.0）将现有5阶段项目扩展为7阶段完整体系，新增节奏律动/多调训练（阶段6）和乐句美学/自评系统（阶段7），同时深化现有各阶段内容、扩展数据层、更新导航和路由。

# 吉他自由之路 — 内容扩展重修版

## 背景

现有项目已完成5阶段基础框架，重修版教程（v2.0）在此基础上新增了两个阶段（节奏律动+多调、乐句美学+自评），并对现有各阶段内容进行了深化。本次扩展目标是将教程文档的全部内容完整落地到 React 项目中。

## 差距分析

| 模块 | 现状 | 重修版新增内容 |
|------|------|--------------|
| 阶段数量 | 5个阶段 | 新增阶段6（节奏+多调）、阶段7（乐句美学） |
| Principle页 | 基础方法论 | 新增「去形状化」理论、调性/指板/音程基础理论 |
| Stage1 | 认音基础 | 新增CAGED解剖练习、单弦级数分布详表 |
| Stage2 | 和弦推导 | 新增G7属七详解、代理和弦 |
| Stage3 | 旋律扒歌 | 新增Cell练习体系（6种核心Cell） |
| Stage4 | 即兴加花 | 新增代理和弦变体、次属和弦、即兴心理训练 |
| Stage5 | 指弹三层 | 新增声部进行、双音旋律 |
| 数据层 | 基础数据 | 新增多调速查、借用和弦、调式应用、动机变形、Cell数据 |
| 导航/路由 | 5阶段 | 新增阶段6、7的路由和导航项 |
| 练习计划 | 3阶段计划 | 扩展为7阶段完整计划 |
| 快速参考 | 基础速查 | 新增借用和弦速查、调式色彩速查 |

## Proposed Changes

---

### 数据层扩展

#### [MODIFY] [stages.ts](file:///Users/sven/code/guitar/src/data/stages.ts)
- 将 `STAGES` 从5个扩展到7个，新增阶段6（节奏·多调）和阶段7（乐句美学）
- 新增 `CELLS` 数据（6种核心Cell：稳定下行/导音解决/上行开放/四度跳跃/下属解决/六度跳跃）
- 新增 `PROXY_CHORDS` 代理和弦数据（C↔Am、C↔Em、F↔Dm、G↔Em）
- 新增 `MOTIF_VARIATIONS` 动机变形数据（6种变形方式）
- 新增 `BORROWED_CHORDS` 借用和弦数据（Fm/Bb/Ab/Eb）
- 新增 `MODE_APPLICATIONS` 调式应用数据（Dorian/Mixolydian/Phrygian/Lydian）
- 更新 `NAV_ITEMS` 导航，新增阶段6、7

#### [MODIFY] [practiceData.ts](file:///Users/sven/code/guitar/src/data/practiceData.ts)
- 将 `STAGE_PLANS` 从3个扩展到7个阶段计划
- 新增阶段6练习计划（节奏律动5min + 多调即兴15min + 录音自评10min）
- 新增阶段7练习计划（动机发展 + 弧线分析 + 录音三遍听法）
- 新增 `MULTI_KEY_TABLE` 多调速查表（C/G/D/A/E/F调）
- 更新通用日常结构，加入节奏律动和录音自评环节

#### [MODIFY] [chords.ts](file:///Users/sven/code/guitar/src/data/chords.ts)
- 新增 `BORROWED_CHORD_DATA`（Fm、Bb、Ab、Eb的完整和弦数据）
- 新增 `KEY_TRANSPOSITIONS` 扩展（补充251进行列）

---

### 类型层扩展

#### [MODIFY] [music.ts](file:///Users/sven/code/guitar/src/types/music.ts)
- 新增 `Cell` 类型（name/degrees/notes/description/usage）
- 新增 `MotifVariation` 类型
- 新增 `BorrowedChord` 类型
- 新增 `ModeApplication` 类型
- 新增 `MultiKeyRow` 类型（多调速查表行）
- `Stage` 类型 id 范围扩展到 1-7

---

### 路由与导航

#### [MODIFY] [App.tsx](file:///Users/sven/code/guitar/src/App.tsx)
- 新增 `/stage/6` 和 `/stage/7` 路由，分别对应 Stage6 和 Stage7 页面

---

### 页面层

#### [MODIFY] [Principle.tsx](file:///Users/sven/code/guitar/src/pages/Principle.tsx)
新增以下内容板块：
- **「去形状化」测试**：Em和弦的三个问题引导
- **1.1 调性理论**：引力场比喻 + 全全半全全全半音程结构表
- **1.2 指板坐标系**：横轴/纵轴规律 + 六弦开放音级数表 + 跨弦找同音规律
- **1.3 音程与张力**：5个张力-解决关系表格

#### [MODIFY] [Stage1.tsx](file:///Users/sven/code/guitar/src/pages/Stage1.tsx)
新增以下内容板块：
- **1-1 去形状化练习**：Am/C/G/Em/D开放和弦的逐弦级数解剖（交互式，点击弦播放）
- **1-2 单弦走级数详表**：6根弦完整的品位→级数对照表（代码块样式）
- **1-3 同级数多位置**：选择级数，高亮指板上所有该级数位置

#### [MODIFY] [Stage2.tsx](file:///Users/sven/code/guitar/src/pages/Stage2.tsx)
新增以下内容板块：
- **2-4 和弦内音透视**：1645各和弦共享音分析（C和Am共享1和3等）
- **2-5 属七和弦G7详解**：双向半音引力（7级上行+4级下行）的可视化说明
- **2-6 代理和弦**：4对代理关系 + 1645的三种变体进行

#### [MODIFY] [Stage3.tsx](file:///Users/sven/code/guitar/src/pages/Stage3.tsx)
新增以下内容板块：
- **3-4 Cell练习体系**：6种核心Cell卡片展示（名称/音程/级数/用途），可点击播放
- **3-5 旋律+低音练习**：拇指轨道和食指轨道的分工说明

#### [MODIFY] [Stage4.tsx](file:///Users/sven/code/guitar/src/pages/Stage4.tsx)
新增以下内容板块：
- **4-2 代理和弦变体**：1645的三种代理变体进行展示
- **4-3 次属和弦**：E7→Am的离调用法说明
- **4-4 即兴心理训练**：3种训练方法（3音限制/对话式/错误接受）

#### [MODIFY] [Stage5.tsx](file:///Users/sven/code/guitar/src/pages/Stage5.tsx)
新增以下内容板块：
- **5-4 声部进行**：旋律/和声/低音三层同步下行示例
- **5-5 双音旋律**：三度/六度双音规则说明

#### [NEW] [Stage6.tsx](file:///Users/sven/code/guitar/src/pages/Stage6.tsx)
全新页面，对应阶段6「节奏·多调」：
- **6-1 节奏内化**：正拍/反拍情绪差异说明 + 基础律动训练方法
- **6-2 用节奏造句**：「一句话」即兴练习 + 乐句三段结构（起/发展/落）
- **6-3 多调训练**：D调过渡练习 + 多调速查表（交互式，可切换调查看1645/251）
- **6-4 调式实际应用**：Dorian/Mixolydian的听觉特征 + 在1645中的使用时机

#### [NEW] [Stage7.tsx](file:///Users/sven/code/guitar/src/pages/Stage7.tsx)
全新页面，对应阶段7「乐句美学」：
- **7-1 动机发展**：6种变形方式卡片（重复/音程拉伸/倒置/节奏变形/移位/截断延伸）
- **7-2 制造弧线**：8-16小节即兴的起点/发展/高潮/落幕结构说明
- **7-3 Call & Response**：问答结构示例（Call落在不稳定音，Response解决）
- **7-4 录音自评系统**：三遍听法（节奏/音符/乐句感）+ 记录规则
- **7-5 高级和声**：借用和弦速查表 + 耳感训练方法
- **7-6 终极判断标准**：5条中高级标志

#### [MODIFY] [PracticePlan.tsx](file:///Users/sven/code/guitar/src/pages/PracticePlan.tsx)
- 更新通用日常结构（新增节奏律动和录音自评环节）
- 扩展各阶段重点调整到7个阶段

#### [MODIFY] [QuickRef.tsx](file:///Users/sven/code/guitar/src/pages/QuickRef.tsx)
新增以下速查表：
- **借用和弦速查**（Fm/Bb/Ab/Eb的级数/来源/效果/典型用法）
- **调式色彩速查**（Dorian/Mixolydian/Phrygian/Lydian的特征音/听感/用法）
- **多调1645速查**（C/G/D/A/E/F调的完整对照）

## Verification Plan

### Automated Tests
```bash
cd /Users/sven/code/guitar
node_modules/.bin/tsc --noEmit
node_modules/.bin/vite build
```

### Manual Verification
- 导航栏出现阶段6、7的链接
- Stage6/Stage7 页面内容完整渲染
- 现有Stage1-5页面新增内容正常显示
- QuickRef 新增三张速查表正常显示
- 构建无 TypeScript 错误


updateAtTime: 2026/3/23 20:03:03

planId: 4830daee-a64b-4248-8179-b5f2b16ea820