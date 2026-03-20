import { useCallback, useRef, useEffect } from 'react'
import * as Tone from 'tone'

/**
 * 音频播放 Hook
 * 使用 Tone.js 实现吉他音色播放
 */
export function useAudio() {
  const synthRef = useRef<Tone.PolySynth | null>(null)
  const isInitializedRef = useRef(false)

  // 吉他音色配置（使用合成器模拟）
  const initAudio = useCallback(async () => {
    if (isInitializedRef.current) return

    await Tone.start()

    // 创建多音色合成器模拟吉他
    synthRef.current = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.01,
        decay: 0.3,
        sustain: 0.4,
        release: 0.8,
      },
    }).toDestination()

    // 降低音量使其更柔和
    synthRef.current.volume.value = -8
    isInitializedRef.current = true
  }, [])

  // 播放单个音符
  const playNote = useCallback(async (pitch: string, duration: number = 0.5) => {
    await initAudio()
    if (synthRef.current) {
      synthRef.current.triggerAttackRelease(pitch, duration)
    }
  }, [initAudio])

  // 播放旋律（逐个音符）
  const playMelody = useCallback(async (
    notes: Array<{pitch: string, duration: number}>,
    onNote?: (index: number) => void
  ) => {
    await initAudio()
    if (!synthRef.current) return

    const now = Tone.now()
    notes.forEach((note, index) => {
      synthRef.current!.triggerAttackRelease(note.pitch, note.duration, now + index * 0.5)
      onNote?.(index)
    })
  }, [initAudio])

  // 停止所有声音
  const stopAll = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.releaseAll()
    }
  }, [])

  // 清理
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.dispose()
      }
    }
  }, [])

  return {
    initAudio,
    playNote,
    playMelody,
    stopAll,
  }
}