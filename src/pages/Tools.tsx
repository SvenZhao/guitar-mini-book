import React, { useState } from 'react'
import Fretboard from '../components/Fretboard/Fretboard'
import { getAllPositionsForPitch } from '../utils/pitchMapper'
import { generateChordProgression } from '../utils/chordGenerator'

const KEY_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const SOLFEGE = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Ti']

export default function Tools() {
  const [selectedKey, setSelectedKey] = useState('C')
  const [selectedNote, setSelectedNote] = useState('Do')

  const highlightedPositions = getAllPositionsForPitch(
    KEY_NOTES[SOLFEGE.indexOf(selectedNote)]
  )

  const chordProgression = generateChordProgression([1, 4, 5, 1], selectedKey)

  return (
    <div className="p-4 space-y-6">
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold">指板工具</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">
          速查音阶与和弦
        </p>
      </div>

      {/* 音阶速查 */}
      <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-4">
        <h2 className="font-medium">音阶速查</h2>

        {/* 调选择 */}
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-muted)]">选择调性</label>
          <div className="flex flex-wrap gap-2">
            {KEY_NOTES.map(key => (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${selectedKey === key
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-zinc-700 text-[var(--color-muted)] hover:bg-zinc-600'
                  }
                `}
              >
                {key}大调
              </button>
            ))}
          </div>
        </div>

        {/* 音名选择 */}
        <div className="space-y-2">
          <label className="text-sm text-[var(--color-muted)]">选择音名</label>
          <div className="flex flex-wrap gap-2">
            {SOLFEGE.map((note, index) => (
              <button
                key={note}
                onClick={() => setSelectedNote(note)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${selectedNote === note
                    ? 'bg-[var(--color-secondary)] text-white'
                    : 'bg-zinc-700 text-[var(--color-muted)] hover:bg-zinc-600'
                  }
                `}
              >
                {note} ({KEY_NOTES[index]})
              </button>
            ))}
          </div>
        </div>

        {/* 指板显示 */}
        <Fretboard
          highlightPositions={highlightedPositions}
          showFretNumbers={true}
          showStringNames={true}
        />

        <p className="text-sm text-[var(--color-muted)]">
          共找到 {highlightedPositions.length} 个位置
        </p>
      </div>

      {/* 和弦进行速查 */}
      <div className="bg-[var(--color-surface)] rounded-xl p-4 space-y-4">
        <h2 className="font-medium">和弦进行速查</h2>
        <p className="text-sm text-[var(--color-muted)]">
          {selectedKey}大调 I-IV-V-I 进行
        </p>

        <div className="grid grid-cols-4 gap-2">
          {chordProgression.map((chord, index) => (
            <div
              key={index}
              className="bg-zinc-700 rounded-lg p-3 text-center"
            >
              <div className="text-xs text-[var(--color-muted)]">
                {index === 0 && 'I'}
                {index === 1 && 'IV'}
                {index === 2 && 'V'}
                {index === 3 && 'I'}
              </div>
              <div className="font-mono font-bold">
                {chord.root}
              </div>
              <div className="text-xs text-[var(--color-muted)]">
                {chord.type === 'major' ? '' : 'm'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}