import { create } from 'zustand'
import type { AppMode, ConnectionStatus } from '@/lib/backend/types'

interface AppState {
  mode: AppMode
  sidebarCollapsed: boolean
  loadingComplete: boolean
  connectionStatus: ConnectionStatus
  setMode: (mode: AppMode) => void
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setLoadingComplete: (complete: boolean) => void
  setConnectionStatus: (status: ConnectionStatus) => void
}

export const useAppStore = create<AppState>((set) => ({
  mode: 'chat',
  sidebarCollapsed: false,
  loadingComplete: false,
  connectionStatus: 'disconnected',
  setMode: (mode) => set({ mode }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setLoadingComplete: (complete) => set({ loadingComplete: complete }),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
}))
