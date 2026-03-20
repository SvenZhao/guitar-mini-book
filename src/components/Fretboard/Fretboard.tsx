import React, { useMemo } from 'react'

interface FretboardProps {
  /** 高亮位置 */
  highlightPositions?: Array<{string: number, fret: number}>
  /** 是否显示品位数字 */
  showFretNumbers?: boolean
  /** 是否显示弦名 */
  showStringNames?: boolean
  /** 点击回调 */
  onPositionClick?: (string: number, fret: number) => void
}

const NUM_STRINGS = 6
const NUM_FRETS = 15
// 标准调弦从6弦到1弦
const STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'E']
// 品位标记点（双数品位在特定位置有标记）
const FRET_MARKERS = [3, 5, 7, 9, 12, 15]

export default function Fretboard({
  highlightPositions = [],
  showFretNumbers = true,
  showStringNames = true,
  onPositionClick,
}: FretboardProps) {
  // 按弦号分组高亮点
  const highlightsByString = useMemo(() => {
    const map: Record<number, number[]> = {}
    highlightPositions.forEach(p => {
      if (!map[p.string]) map[p.string] = []
      map[p.string].push(p.fret)
    })
    return map
  }, [highlightPositions])

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[500px]">
        {/* 弦名行 */}
        {showStringNames && (
          <div className="flex mb-1">
            <div className="w-6" />
            <div className="flex-1 flex">
              {STRING_NAMES.map((name, idx) => (
                <div
                  key={idx}
                  className="flex-1 text-center text-xs text-[var(--color-muted)] font-mono"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 指板 */}
        <div className="relative">
          {/* 6根弦 */}
          <div className="flex flex-col gap-2 py-2">
            {Array.from({ length: NUM_STRINGS }, (_, idx) => {
              const stringNum = NUM_STRINGS - idx // 6,5,4,3,2,1
              const stringFrets = highlightsByString[stringNum] || []
              return (
                <div key={stringNum} className="relative h-2">
                  {/* 弦线 - 6根弦 */}
                  <div
                    className={`absolute inset-y-1/2 left-0 right-0 rounded-full ${
                      stringNum === 1
                        ? 'h-[3px] bg-gradient-to-r from-zinc-300 via-white to-zinc-300 shadow-[0_0_4px_rgba(255,255,255,0.5)]'
                        : 'h-[2px] bg-gradient-to-r from-zinc-500 via-zinc-400 to-zinc-500'
                    }`}
                  />

                  {/* 高亮点 - 画在弦上 */}
                  {stringFrets.map(fret => {
                    // 计算位置：品丝宽度等分，+0.5偏移到品丝中央
                    const leftPercent = (fret / NUM_FRETS) * 100
                    return (
                      <div
                        key={fret}
                        className="absolute top-1/2 -translate-y-1/2 w-5 h-5 -ml-2.5 rounded-full bg-[var(--color-primary)] border-2 border-white shadow-lg cursor-pointer z-10 hover:bg-indigo-400 transition-colors"
                        style={{ left: `${leftPercent}%` }}
                        onClick={() => onPositionClick?.(stringNum, fret)}
                      />
                    )
                  })}
                </div>
              )
            })}
          </div>

          {/* 品丝 - 垂直线 */}
          <div className="absolute inset-0 flex pointer-events-none">
            {Array.from({ length: NUM_FRETS + 1 }, (_, fretIdx) => (
              <div
                key={fretIdx}
                className={`flex-1 ${fretIdx === 0 ? 'bg-zinc-600' : 'border-l border-zinc-600'}`}
              />
            ))}
          </div>

          {/* 品位标记点 */}
          <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none">
            {FRET_MARKERS.filter(f => f <= NUM_FRETS).map(fret => (
              <div
                key={fret}
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-zinc-600"
                style={{ left: `calc(${(fret - 0.5) / NUM_FRETS} * 100%)` }}
              />
            ))}
          </div>

          {/* 品数 */}
          {showFretNumbers && (
            <div className="flex mt-1">
              <div className="w-6" />
              <div className="flex-1 flex">
                {Array.from({ length: NUM_FRETS }, (_, fretIdx) => (
                  <div
                    key={fretIdx}
                    className="flex-1 text-center text-xs text-[var(--color-muted)]"
                  >
                    {fretIdx + 1}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}