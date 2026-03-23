/**
 * useAudio Hook
 * 职责：封装 Tone.js 音频播放逻辑，提供播放单音、和弦、音阶的接口
 * 依赖：tone, src/utils/musicTheory.ts
 */
import { useCallback, useRef, useEffect } from 'react'
import * as Tone from 'tone'
import { fretToMidi } from '@/utils/musicTheory'

/** 音频播放状态 */
export interface AudioState {
  /** 播放单个音符（MIDI格式，如 'C4'）*/
  playNote: (midiNote: string, duration?: string) => Promise<void>
  /** 播放和弦（多个 MIDI 音符同时）*/
  playChord: (midiNotes: string[], duration?: string) => Promise<void>
  /** 按顺序播放音阶（逐音播放）*/
  playScale: (midiNotes: string[], interval?: number) => Promise<void>
  /** 播放指板上某个位置的音 */
  playFretPosition: (stringIndex: number, fret: number) => Promise<void>
  /** 停止所有音频 */
  stopAll: () => void
  /** 是否正在播放 */
  isPlaying: boolean
}

/**
 * 创建拨弦音色合成器（模拟吉他音色）
 * 使用 PluckSynth 模拟拨弦效果
 */
function createGuitarSynth(): Tone.PluckSynth {
  return new Tone.PluckSynth({
    attackNoise: 1,
    dampening: 4000,
    resonance: 0.98,
  }).toDestination()
}

/**
 * 创建和弦播放用的多音合成器
 */
function createPolySynth(): Tone.PolySynth {
  return new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'triangle' },
    envelope: {
      attack: 0.02,
      decay: 0.3,
      sustain: 0.4,
      release: 1.5,
    },
  }).toDestination()
}

/**
 * useAudio Hook
 * 管理 Tone.js 合成器的生命周期，提供音频播放方法
 * @returns AudioState 音频播放接口
 */
export function useAudio(): AudioState {
  const pluckSynthRef = useRef<Tone.PluckSynth | null>(null)
  const polySynthRef = useRef<Tone.PolySynth | null>(null)
  const isPlayingRef = useRef(false)
  const scaleTimeoutRef = useRef<ReturnType<typeof setTimeout>[]>([])

  // 初始化合成器（懒加载，避免在用户交互前创建 AudioContext）
  const ensureSynths = useCallback(async () => {
    await Tone.start()
    if (!pluckSynthRef.current) {
      pluckSynthRef.current = createGuitarSynth()
    }
    if (!polySynthRef.current) {
      polySynthRef.current = createPolySynth()
    }
  }, [])

  // 组件卸载时清理合成器
  useEffect(() => {
    return () => {
      pluckSynthRef.current?.dispose()
      polySynthRef.current?.dispose()
      scaleTimeoutRef.current.forEach(clearTimeout)
    }
  }, [])

  /**
   * 播放单个音符
   * @param midiNote - MIDI 音符，如 'C4'
   * @param duration - 持续时间，默认 '8n'（八分音符）
   */
  const playNote = useCallback(async (midiNote: string, duration = '8n') => {
    await ensureSynths()
    pluckSynthRef.current?.triggerAttackRelease(midiNote, duration)
  }, [ensureSynths])

  /**
   * 播放和弦（多音同时）
   * @param midiNotes - MIDI 音符数组
   * @param duration - 持续时间，默认 '2n'（二分音符）
   */
  const playChord = useCallback(async (midiNotes: string[], duration = '2n') => {
    await ensureSynths()
    if (!polySynthRef.current) return
    // 琶音效果：每个音间隔 30ms 依次触发
    midiNotes.forEach((note, index) => {
      setTimeout(() => {
        polySynthRef.current?.triggerAttackRelease(note, duration)
      }, index * 30)
    })
  }, [ensureSynths])

  /**
   * 按顺序播放音阶（逐音播放）
   * @param midiNotes - MIDI 音符数组（按顺序）
   * @param interval - 每个音之间的间隔（毫秒），默认 400ms
   */
  const playScale = useCallback(async (midiNotes: string[], interval = 400) => {
    await ensureSynths()
    if (isPlayingRef.current) return
    isPlayingRef.current = true

    // 清除之前的定时器
    scaleTimeoutRef.current.forEach(clearTimeout)
    scaleTimeoutRef.current = []

    midiNotes.forEach((note, index) => {
      const timeout = setTimeout(() => {
        pluckSynthRef.current?.triggerAttackRelease(note, '8n')
        if (index === midiNotes.length - 1) {
          isPlayingRef.current = false
        }
      }, index * interval)
      scaleTimeoutRef.current.push(timeout)
    })
  }, [ensureSynths])

  /**
   * 播放指板上某个位置的音
   * @param stringIndex - 弦索引（0=6弦，5=1弦）
   * @param fret - 品位
   */
  const playFretPosition = useCallback(async (stringIndex: number, fret: number) => {
    const midiNote = fretToMidi(stringIndex, fret)
    await playNote(midiNote, '4n')
  }, [playNote])

  /**
   * 停止所有音频播放
   */
  const stopAll = useCallback(() => {
    scaleTimeoutRef.current.forEach(clearTimeout)
    scaleTimeoutRef.current = []
    isPlayingRef.current = false
    Tone.Transport.stop()
  }, [])

  return {
    playNote,
    playChord,
    playScale,
    playFretPosition,
    stopAll,
    isPlaying: isPlayingRef.current,
  }
}
