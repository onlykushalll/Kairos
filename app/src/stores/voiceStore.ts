import { create } from 'zustand'
import type { VoiceState } from '@/lib/backend/types'

interface VoiceStoreState {
  voiceState: VoiceState
  isRecording: boolean
  audioLevel: number
  setVoiceState: (state: VoiceState) => void
  setRecording: (recording: boolean) => void
  setAudioLevel: (level: number) => void
}

export const useVoiceStore = create<VoiceStoreState>((set) => ({
  voiceState: 'idle',
  isRecording: false,
  audioLevel: 0,
  setVoiceState: (voiceState) => set({ voiceState }),
  setRecording: (isRecording) =>
    set({ isRecording, voiceState: isRecording ? 'recording' : 'idle' }),
  setAudioLevel: (audioLevel) => set({ audioLevel }),
}))
