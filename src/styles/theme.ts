/**
 * Mantine 主题配置
 * 职责：将原 HTML 的 CSS 变量配色系统迁移到 Mantine theme
 * 依赖：@mantine/core
 */
import { createTheme, MantineColorsTuple } from '@mantine/core'

// ── 自定义颜色（10色阶，Mantine 要求）──
const inkColor: MantineColorsTuple = [
  '#f5f5f4', // 0
  '#e8e5de', // 1 --paper3
  '#d8d4cb', // 2 --border
  '#9b9b94', // 3 --ink4
  '#6b6b66', // 4 --ink3
  '#3d3d3a', // 5 --ink2
  '#2a2a28', // 6
  '#1a1a18', // 7 --ink
  '#141412', // 8
  '#0e0e0c', // 9
]

const blueColor: MantineColorsTuple = [
  '#e8f0fb', // 0 --blue-l
  '#d0e2f7', // 1
  '#a8c8ef', // 2
  '#7aaee7', // 3
  '#4a85c8', // 4 --blue-m
  '#2a6ab8', // 5
  '#1a5fa8', // 6 --blue
  '#154e8a', // 7
  '#103d6c', // 8
  '#0b2c4e', // 9
]

const purpleColor: MantineColorsTuple = [
  '#eeedfb', // 0 --purple-l
  '#dddcf7', // 1
  '#bbbaf0', // 2
  '#9998e8', // 3
  '#7068cc', // 4 --purple-m
  '#5a52be', // 5
  '#4a42b0', // 6 --purple
  '#3a3290', // 7
  '#2a2270', // 8
  '#1a1250', // 9
]

const tealColor: MantineColorsTuple = [
  '#e0f4ee', // 0 --teal-l
  '#c0e9dd', // 1
  '#80d3bb', // 2
  '#40bd99', // 3
  '#2a9b78', // 4 --teal-m
  '#1a8060', // 5
  '#0d6b52', // 6 --teal
  '#0a5642', // 7
  '#074132', // 8
  '#042c22', // 9
]

const amberColor: MantineColorsTuple = [
  '#faecd8', // 0 --amber-l
  '#f5d9b1', // 1
  '#eab36a', // 2
  '#df8d23', // 3
  '#c07020', // 4 --amber-m
  '#a05818', // 5
  '#7a4808', // 6 --amber
  '#623a06', // 7
  '#4a2c04', // 8
  '#321e02', // 9
]

const greenColor: MantineColorsTuple = [
  '#e8f2dc', // 0 --green-l
  '#d1e5b9', // 1
  '#a3cb73', // 2
  '#75b12d', // 3
  '#5a9020', // 4 --green-m
  '#447018', // 5
  '#325c10', // 6 --green
  '#284a0d', // 7
  '#1e380a', // 8
  '#142607', // 9
]

const coralColor: MantineColorsTuple = [
  '#faebe6', // 0 --coral-l
  '#f5d7ce', // 1
  '#ebaf9d', // 2
  '#e1876c', // 3
  '#d75f3b', // 4
  '#c0431f', // 5
  '#8c3218', // 6 --coral
  '#702814', // 7
  '#541e10', // 8
  '#38140b', // 9
]

/**
 * Mantine 主题
 * - 自定义字体：Noto Serif SC / Noto Sans SC / JetBrains Mono
 * - 自定义配色：与原 HTML CSS 变量保持一致
 * - 默认圆角：md（8px）
 */
export const theme = createTheme({
  fontFamily: "'Noto Sans SC', sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', monospace",
  headings: {
    fontFamily: "'Noto Serif SC', serif",
    fontWeight: '700',
  },
  colors: {
    ink: inkColor,
    blue: blueColor,
    purple: purpleColor,
    teal: tealColor,
    amber: amberColor,
    green: greenColor,
    coral: coralColor,
  },
  primaryColor: 'blue',
  defaultRadius: 'md',
  breakpoints: {
    xs: '30em',
    sm: '48em',
    md: '64em',
    lg: '74em',
    xl: '90em',
  },
  components: {
    Table: {
      defaultProps: {
        striped: true,
        highlightOnHover: true,
        withTableBorder: true,
        withColumnBorders: false,
      },
    },
  },
})

// ── CSS 变量映射（供 global.css 使用）──
export const cssVars = {
  ink: '#1a1a18',
  ink2: '#3d3d3a',
  ink3: '#6b6b66',
  ink4: '#9b9b94',
  paper: '#faf9f6',
  paper2: '#f2f0eb',
  paper3: '#e8e5de',
  border: '#d8d4cb',
  blue: '#1a5fa8',
  blueL: '#e8f0fb',
  blueM: '#4a85c8',
  purple: '#4a42b0',
  purpleL: '#eeedfb',
  purpleM: '#7068cc',
  teal: '#0d6b52',
  tealL: '#e0f4ee',
  tealM: '#2a9b78',
  amber: '#7a4808',
  amberL: '#faecd8',
  amberM: '#c07020',
  green: '#325c10',
  greenL: '#e8f2dc',
  greenM: '#5a9020',
  coral: '#8c3218',
  coralL: '#faebe6',
  red: '#9b1c1c',
  redL: '#fce8e8',
}
