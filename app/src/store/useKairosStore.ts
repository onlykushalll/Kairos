import { create } from 'zustand'
import { generateId } from '@/lib/utils'
import { wsClient } from '@/lib/websocket'
import { encodeWAV } from '@/lib/audio'
import type {
  AppMode,
  ConnectionStatus,
  Conversation,
  Message,
  Tool,
  VoiceState,
} from '@/types'

let mediaStream: MediaStream | null = null
let audioCtx: AudioContext | null = null
let recorderNode: ScriptProcessorNode | null = null
let audioSamples: number[] = []

const seedTools: Tool[] = [
  { id: 'web', name: 'Web Search', description: 'Search the web', enabled: true },
  { id: 'files', name: 'File Search', description: 'Search local files', enabled: true },
  { id: 'terminal', name: 'Terminal', description: 'Run shell commands', enabled: false },
]

interface KairosState {
  mode: AppMode
  sidebarCollapsed: boolean
  isLoading: boolean
  loadingComplete: boolean
  connectionStatus: ConnectionStatus
  chatSearch: string

  conversations: Conversation[]
  theme: 'dark' | 'light'
  settingsOpen: boolean
  settingsActiveTab: 'profile' | 'instructions' | 'memory' | 'appearance' | 'tools'
  toolsPanelOpen: boolean
  activeConversationId: string | null
  messages: Message[]
  isStreaming: boolean
  streamingMessageId: string | null

  voiceState: VoiceState
  isRecording: boolean
  audioLevel: number
  recordingLocked: boolean

  tools: Tool[]

  settingsData: { context: string; customInstructions: string } | null
  memoryStats: { total_turns: number; total_tool_executions: number; learned_facts: number; total_sessions: number; current_session: number | null } | null
  memoryFacts: string

  composerError: string | null
  toast: { message: string; type: 'info' | 'error' | 'success' } | null
  showToast: (message: string, type?: 'info' | 'error' | 'success') => void
  retryMessage: (messageId: string) => void

  mcpConsentRequest: { tool_name: string; arguments: any } | null
  mcpGlowActive: boolean
  mcpGlowTool: string | null
  approveMcpConsent: () => void
  rejectMcpConsent: () => void

  btwOpen: boolean
  btwMessages: Record<string, Array<{ role: 'user' | 'assistant'; content: string; status?: 'streaming' | 'complete' | 'failed'; timestamp?: number }>>
  btwStreaming: boolean
  btwIncludeContext: boolean
  btwModel: string
  setBtwOpen: (open: boolean) => void
  setBtwIncludeContext: (include: boolean) => void
  setBtwModel: (model: string) => void
  sendBtwMessage: (text: string) => void
  cancelBtwMessage: () => void
  clearBtwChat: () => void

  setMode: (mode: AppMode) => void
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setIsLoading: (loading: boolean) => void
  setLoadingComplete: (complete: boolean) => void
  setConnectionStatus: (status: ConnectionStatus) => void
  setChatSearch: (query: string) => void
  toggleTheme: () => void
  setTheme: (theme: 'dark' | 'light') => void
  setSettingsOpen: (open: boolean) => void
  setSettingsActiveTab: (tab: 'profile' | 'instructions' | 'memory' | 'appearance' | 'tools') => void
  setToolsPanelOpen: (open: boolean) => void

  createConversation: () => string
  setActiveConversation: (id: string) => void
  sendUserMessage: (text: string) => void
  receiveStreamedResponse: (conversationId: string, messageId: string, chunk: string) => void
  finalizeStream: (conversationId: string, messageId: string) => void

  setVoiceState: (state: VoiceState) => void
  startRecording: () => void
  stopRecording: () => void
  sendAudioChunk: (audio: string, mimeType?: string) => void
  setAudioLevel: (level: number) => void

  toggleTool: (id: string) => void
  initBackend: () => () => void

  getSettings: () => void
  saveSettings: (data: { context?: string; customInstructions?: string }) => void
  getMemoryStats: () => void
  toggleService: (service: string, action: 'start' | 'stop') => void
}

function syncHtmlTheme(theme: 'dark' | 'light') {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.remove('light')
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
    root.classList.add('light')
  }
}

function syncMessages(conversations: Conversation[], activeId: string | null): Message[] {
  if (!activeId) return []
  return conversations.find((c) => c.id === activeId)?.messages ?? []
}

function withMessages(
  conversations: Conversation[],
  activeId: string | null
): Pick<KairosState, 'conversations' | 'messages'> {
  return { conversations, messages: syncMessages(conversations, activeId) }
}

export const useKairosStore = create<KairosState>((set, get) => ({
  mode: 'chat',
  sidebarCollapsed: false,
  isLoading: true,
  loadingComplete: false,
  connectionStatus: 'disconnected',
  chatSearch: '',

  conversations: [],
  activeConversationId: null,
  theme: 'dark',
  settingsOpen: false,
  settingsActiveTab: 'profile',
  toolsPanelOpen: false,
  messages: [],
  isStreaming: false,
  streamingMessageId: null,

  voiceState: 'idle',
  isRecording: false,
  audioLevel: 0,
  recordingLocked: false,

  tools: seedTools,

  settingsData: null,
  memoryStats: null,
  memoryFacts: '',
  composerError: null,
  toast: null,
  mcpConsentRequest: null,
  mcpGlowActive: false,
  mcpGlowTool: null,
  approveMcpConsent: () => {
    const req = get().mcpConsentRequest
    if (req) {
      wsClient.sendMcpConsentResponse(true)
      set({ mcpConsentRequest: null })
    }
  },
  rejectMcpConsent: () => {
    const req = get().mcpConsentRequest
    if (req) {
      wsClient.sendMcpConsentResponse(false)
      set({ mcpConsentRequest: null })
    }
  },
  btwOpen: false,
  btwMessages: {},
  btwStreaming: false,
  btwIncludeContext: true,
  btwModel: 'auto',

  setMode: (mode) => {
    const currentMode = get().mode
    if (currentMode === 'voice' && mode === 'chat') {
      const { isRecording } = get()
      if (isRecording) {
        get().stopRecording()
        set({
          isRecording: false,
          voiceState: 'idle',
          recordingLocked: false,
          audioLevel: 0,
        })
        wsClient.updateVoiceState('idle')
      }
    }
    set({ mode })
  },
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setLoadingComplete: (loadingComplete) => set({ loadingComplete }),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setChatSearch: (query) => set({ chatSearch: query }),
  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark'
    set({ theme: nextTheme })
    syncHtmlTheme(nextTheme)
  },
  setTheme: (theme) => {
    set({ theme })
    syncHtmlTheme(theme)
  },
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setSettingsActiveTab: (settingsActiveTab) => set({ settingsActiveTab }),
  setToolsPanelOpen: (open) => {
    if (open) {
      set({ settingsOpen: true, settingsActiveTab: 'tools' })
    } else {
      set({ settingsOpen: false })
    }
  },

  setBtwOpen: (btwOpen) => set({ btwOpen }),
  setBtwIncludeContext: (btwIncludeContext) => set({ btwIncludeContext }),
  setBtwModel: (btwModel) => set({ btwModel }),
  clearBtwChat: () => set((s) => {
    const convId = s.activeConversationId ?? 'default'
    return { btwMessages: { ...s.btwMessages, [convId]: [] }, btwStreaming: false }
  }),
  cancelBtwMessage: () => {
    wsClient.cancelBtwMessage()
    set((s) => {
      const convId = s.activeConversationId ?? 'default'
      const msgs = [...(s.btwMessages[convId] ?? [])]
      if (msgs.length > 0) {
        const last = msgs[msgs.length - 1]
        if (last.role === 'assistant' && last.status === 'streaming') {
          last.status = 'failed' as const
          last.content += ' [Stopped]'
        }
      }
      return { btwMessages: { ...s.btwMessages, [convId]: msgs }, btwStreaming: false }
    })
  },
  sendBtwMessage: (text) => {
    const trimmed = text.trim()
    if (!trimmed || get().btwStreaming) return

    const convId = get().activeConversationId ?? 'default'
    const userMsg = { role: 'user' as const, content: trimmed, timestamp: Date.now() }
    const assistantMsg = { role: 'assistant' as const, content: '', status: 'streaming' as const, timestamp: Date.now() }

    const currentMsgs = get().btwMessages[convId] ?? []
    const nextBtwMessages = [...currentMsgs, userMsg, assistantMsg]

    set((s) => ({
      btwMessages: { ...s.btwMessages, [convId]: nextBtwMessages },
      btwStreaming: true
    }))

    const history = nextBtwMessages.slice(0, -1).map(m => ({ role: m.role, content: m.content }))

    wsClient.sendBtwMessage({
      history,
      includeContext: get().btwIncludeContext,
      mainConversationId: get().activeConversationId,
      model: get().btwModel
    })
  },

  showToast: (message, type = 'info') => {
    set({ toast: { message, type } })
    setTimeout(() => {
      if (get().toast?.message === message) {
        set({ toast: null })
      }
    }, 3000)
  },

  retryMessage: (messageId) => {
    const { activeConversationId, conversations } = get()
    if (!activeConversationId) return
    const activeConv = conversations.find((c) => c.id === activeConversationId)
    if (!activeConv) return
    const msg = activeConv.messages.find((m) => m.id === messageId)
    if (!msg) return

    const nextConversations = conversations.map((c) =>
      c.id === activeConversationId
        ? {
            ...c,
            messages: c.messages.filter((m) => m.id !== messageId),
            updatedAt: Date.now(),
          }
        : c
    )
    set(withMessages(nextConversations, activeConversationId))

    get().sendUserMessage(msg.content)
  },

  createConversation: () => {
    wsClient.newConversation()
    return ''
  },

  setActiveConversation: (id) => {
    set({ activeConversationId: id })
    localStorage.setItem('kairos_active_conv_id', id)
    wsClient.loadConversation(Number(id))
  },

  sendUserMessage: (text) => {
    if (get().isStreaming) return

    const trimmed = text.trim()
    if (!trimmed) return


    let { activeConversationId, conversations } = get()
    if (!activeConversationId) {
      wsClient.newConversation()
      return
    }

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: trimmed,
      timestamp: Date.now(),
      status: 'sent',
    }

    const assistantId = generateId()
    const assistantMessage: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      streaming: true,
      status: 'streaming',
    }

    const nextConversations = conversations.map((c) =>
      c.id === activeConversationId
        ? {
            ...c,
            messages: [...c.messages, userMessage, assistantMessage],
            updatedAt: Date.now(),
            title:
              c.messages.length === 0
                ? trimmed.slice(0, 40) + (trimmed.length > 40 ? '…' : '')
                : c.title,
          }
        : c
    )

    set({
      ...withMessages(nextConversations, activeConversationId),
      isStreaming: true,
      streamingMessageId: assistantId,
      composerError: null,
    })

    wsClient.sendUserMessage({
      conversationId: activeConversationId,
      content: trimmed,
      assistantMessageId: assistantId,
    })
  },

  receiveStreamedResponse: (conversationId, messageId, chunk) => {
    set((s) => {
      const conversations = s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, content: m.content + chunk } : m
              ),
            }
          : c
      )
      return withMessages(conversations, s.activeConversationId)
    })
  },

  finalizeStream: (conversationId, messageId) => {
    set((s) => {
      const conversations = s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, streaming: false } : m
              ),
            }
          : c
      )
      return {
        ...withMessages(conversations, s.activeConversationId),
        isStreaming: false,
        streamingMessageId: null,
      }
    })
  },

  setVoiceState: (voiceState) => set({ voiceState }),

  startRecording: async () => {
    if (get().isStreaming) return

    const { recordingLocked, isRecording } = get()
    if (recordingLocked || isRecording) return
    set({ isRecording: true, voiceState: 'listening', recordingLocked: true })
    wsClient.updateVoiceState('listening')

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      audioCtx = new AudioContext({ sampleRate: 16000 })
      const source = audioCtx.createMediaStreamSource(mediaStream)
      
      recorderNode = audioCtx.createScriptProcessor(4096, 1, 1)
      audioSamples = []
      
      recorderNode.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0)
        for (let i = 0; i < inputData.length; i++) {
          audioSamples.push(inputData[i])
        }
      }
      
      source.connect(recorderNode)
      recorderNode.connect(audioCtx.destination)
    } catch (err) {
      console.error('[Store] Failed to start voice recording', err)
      set({ isRecording: false, voiceState: 'idle', recordingLocked: false })
    }
  },

  stopRecording: () => {
    const { isRecording, activeConversationId } = get()
    if (!isRecording) return

    set({ isRecording: false, voiceState: 'thinking' })
    wsClient.updateVoiceState('thinking')

    if (recorderNode) {
      recorderNode.disconnect()
      recorderNode = null
    }
    if (audioCtx) {
      audioCtx.close()
      audioCtx = null
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop())
      mediaStream = null
    }

    let convId = activeConversationId
    if (!convId) {
      wsClient.newConversation()
      setTimeout(() => set({ recordingLocked: false }), 500)
      return
    }

    if (audioSamples.length > 0) {
      const samples = new Float32Array(audioSamples)
      const base64Wav = encodeWAV(samples, 16000)
      get().sendAudioChunk(base64Wav, 'audio/wav')
    }

    setTimeout(() => set({ recordingLocked: false }), 500)
  },

  sendAudioChunk: (audio, mimeType = 'audio/wav') => {
    let { activeConversationId } = get()
    if (!activeConversationId) return
    wsClient.sendAudioChunk({
      conversationId: activeConversationId,
      audio,
      mimeType,
    })
  },

  setAudioLevel: (audioLevel) => set({ audioLevel }),

  toggleTool: (id) => {
    set((s) => ({
      tools: s.tools.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t)),
    }))
  },

  getSettings: () => {
    wsClient.getSettings()
  },

  saveSettings: (data) => {
    wsClient.saveSettings(data)
  },

  getMemoryStats: () => {
    wsClient.getMemoryStats()
  },

  toggleService: (service, action) => {
    wsClient.toggleService(service, action)
  },

  initBackend: () => {
    wsClient.connect()

    const unsubs = [
      wsClient.on('btw_chunk', ({ chunk, isComplete, error }) => {
        set((s) => {
          const convId = s.activeConversationId ?? 'default'
          const msgs = [...(s.btwMessages[convId] ?? [])]
          if (msgs.length === 0) return {}
          const last = msgs[msgs.length - 1]
          if (last.role !== 'assistant') return {}

          if (error) {
            last.content = `Error: ${error}`
            last.status = 'failed' as const
            return { btwMessages: { ...s.btwMessages, [convId]: msgs }, btwStreaming: false }
          }

          if (isComplete) {
            last.status = 'complete' as const
            return { btwMessages: { ...s.btwMessages, [convId]: msgs }, btwStreaming: false }
          }

          last.content += chunk
          return { btwMessages: { ...s.btwMessages, [convId]: msgs } }
        })
      }),
      wsClient.on('connection', ({ status }) => {
        get().setConnectionStatus(status)
        if (status === 'connected') {
          wsClient.listConversations()
        } else if (status === 'disconnected') {
          if (get().isStreaming) {
            const { activeConversationId, conversations } = get()
            if (activeConversationId) {
              const warningMsg: Message = {
                id: generateId(),
                role: 'system',
                content: '⚠️ Connection lost mid-response. The message may be incomplete.',
                timestamp: Date.now(),
              }
              const nextConversations = conversations.map((c) =>
                c.id === activeConversationId
                  ? {
                      ...c,
                      messages: c.messages.map((m) =>
                        m.streaming ? { ...m, streaming: false, status: 'complete' as const } : m
                      ).concat(warningMsg),
                      updatedAt: Date.now(),
                    }
                  : c
              )
              set({
                ...withMessages(nextConversations, activeConversationId),
                isStreaming: false,
                streamingMessageId: null,
                voiceState: 'idle',
              })
            } else {
              set({ isStreaming: false, streamingMessageId: null, voiceState: 'idle' })
            }
          }
        }
      }),
      wsClient.on('message_cancelled', () => {
        const { activeConversationId, conversations } = get()
        if (activeConversationId) {
          const systemMsg: Message = {
            id: generateId(),
            role: 'system',
            content: 'Response stopped.',
            timestamp: Date.now(),
          }
          const nextConversations = conversations.map((c) =>
            c.id === activeConversationId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.streaming ? { ...m, streaming: false, status: 'complete' as const } : m
                  ).concat(systemMsg),
                  updatedAt: Date.now(),
                }
              : c
          )
          set({
            ...withMessages(nextConversations, activeConversationId),
            isStreaming: false,
            streamingMessageId: null,
            voiceState: 'idle',
          })
        } else {
          set({ isStreaming: false, streamingMessageId: null, voiceState: 'idle' })
        }
      }),
      wsClient.on('message_chunk', ({ conversationId, messageId, chunk }) => {
        if (conversationId !== get().activeConversationId) {
          return
        }
        get().receiveStreamedResponse(conversationId, messageId, chunk)
      }),
      wsClient.on('message_complete', ({ conversationId, message }) => {
        if (conversationId !== get().activeConversationId) {
          return
        }
        get().finalizeStream(conversationId, message.id)
        wsClient.listConversations()
      }),
      wsClient.on('voice_state', ({ state }) => {
        if (get().isRecording && (state === 'idle' || state === 'speaking')) {
          return
        }
        get().setVoiceState(state)
      }),
      wsClient.on('tools_update', ({ tools }) => set({ tools })),
      wsClient.on('error', ({ code, message }) => {
        console.warn('[KAIROS] error event:', code, message)
        const { activeConversationId, conversations, isStreaming } = get()

        if (isStreaming) {
          const nextConversations = conversations.map((c) =>
            c.id === activeConversationId
              ? {
                  ...c,
                  messages: c.messages.filter((m) => m.id !== get().streamingMessageId),
                  updatedAt: Date.now(),
                }
              : c
          )
          set({
            ...withMessages(nextConversations, activeConversationId),
            isStreaming: false,
            streamingMessageId: null,
          })
        }

        if (code === 'busy') {
          get().showToast('Waiting for response...', 'info')
        } else if (code === 'no_internet') {
          set({ connectionStatus: 'disconnected' })
        } else if (code === 'rate_limited') {
          set({ voiceState: 'thinking' })
        } else if (code === 'too_long') {
          set({ composerError: message })
        } else {
          if (activeConversationId) {
            const activeConv = conversations.find((c) => c.id === activeConversationId)
            let nextMsgs = activeConv ? [...activeConv.messages] : []
            
            const lastUserIndex = [...nextMsgs].reverse().findIndex((m) => m.role === 'user')
            if (lastUserIndex !== -1) {
              const actualIndex = nextMsgs.length - 1 - lastUserIndex
              nextMsgs = nextMsgs.map((m, idx) =>
                idx === actualIndex ? { ...m, status: 'failed' as const } : m
              )
            }

            const systemMsg: Message = {
              id: generateId(),
              role: 'system',
              content: code === 'tool_failed' ? `A tool failed to execute: ${message}` : message,
              timestamp: Date.now(),
            }

            const nextConversations = conversations.map((c) =>
              c.id === activeConversationId
                ? {
                    ...c,
                    messages: [...nextMsgs, systemMsg],
                    updatedAt: Date.now(),
                  }
                : c
            )
            set(withMessages(nextConversations, activeConversationId))
          }
        }
      }),

      wsClient.on('conversations_list', ({ conversations }) => {
        const mapped = conversations.map((c: any) => {
          const existing = get().conversations.find((ec) => ec.id === String(c.id))
          return {
            id: String(c.id),
            title: c.title,
            messages: existing ? existing.messages : [],
            createdAt: c.started_at ? new Date(c.started_at).getTime() : Date.now(),
            updatedAt: c.ended_at ? new Date(c.ended_at).getTime() : Date.now(),
          }
        })
        set({ conversations: mapped })

        const current = conversations.find((c: any) => c.is_current)
        const activeId = get().activeConversationId || localStorage.getItem('kairos_active_conv_id')
        if (current && !activeId) {
          const stringId = String(current.id)
          set({ activeConversationId: stringId })
          localStorage.setItem('kairos_active_conv_id', stringId)
          wsClient.loadConversation(current.id)
        } else if (!activeId && mapped.length > 0) {
          const firstId = mapped[0].id
          set({ activeConversationId: firstId })
          localStorage.setItem('kairos_active_conv_id', firstId)
          wsClient.loadConversation(Number(firstId))
        } else if (activeId) {
          set({ activeConversationId: activeId })
          localStorage.setItem('kairos_active_conv_id', activeId)
          
          const activeConv = mapped.find(c => c.id === activeId)
          if (!activeConv || activeConv.messages.length === 0) {
            wsClient.loadConversation(Number(activeId))
          }
        }
      }),

      wsClient.on('conversation_loaded', ({ sessionId, messages }) => {
        const mappedMessages: Message[] = messages.map((m: any) => ({
          id: m.id ? String(m.id) : generateId(),
          role: m.role,
          content: m.content,
          timestamp: typeof m.timestamp === 'string' ? new Date(m.timestamp).getTime() : m.timestamp,
        }))
        set((s) => {
          const conversations = s.conversations.map((c) =>
            c.id === String(sessionId) ? { ...c, messages: mappedMessages } : c
          )
          return withMessages(conversations, String(sessionId))
        })
      }),

      wsClient.on('conversation_created', ({ sessionId }) => {
        const newConv: Conversation = {
          id: String(sessionId),
          title: 'New conversation',
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        set((s) => {
          const filteredConversations = s.conversations.filter(
            (c) => c.messages.length > 0 || c.id === String(sessionId)
          )
          const stringId = String(sessionId)
          localStorage.setItem('kairos_active_conv_id', stringId)
          return {
            ...withMessages([newConv, ...filteredConversations], stringId),
            activeConversationId: stringId,
          }
        })
      }),

      wsClient.on('settings_data', ({ context, customInstructions }) => {
        set({ settingsData: { context, customInstructions } })
      }),

      wsClient.on('settings_saved', () => {
        console.log('[Store] Settings saved successfully')
      }),

      wsClient.on('service_toggled', ({ service, result }) => {
        console.log(`[Store] Service ${service} toggled: ${result}`)
      }),

      wsClient.on('memory_stats', ({ stats, facts }) => {
        set({ memoryStats: stats, memoryFacts: facts })
      }),
      wsClient.on('mcp_consent_request', ({ tool_name, arguments: args }) => {
        set({ mcpConsentRequest: { tool_name, arguments: args } })
      }),
      wsClient.on('mcp_glow_state', ({ active, tool_name }) => {
        set({ mcpGlowActive: active, mcpGlowTool: active ? tool_name : null })
      }),
    ]

    return () => {
      unsubs.forEach((u) => u())
      wsClient.disconnect()
    }
  },
}))

export function useActiveConversation(): Conversation | undefined {
  return useKairosStore((s) =>
    s.conversations.find((c) => c.id === s.activeConversationId)
  )
}

export function useFilteredConversations(): Conversation[] {
  return useKairosStore((s) => {
    const q = s.chatSearch.trim().toLowerCase()
    if (!q) return s.conversations
    return s.conversations.filter((c) => c.title.toLowerCase().includes(q))
  })
}

export function useMessages(): Message[] {
  return useKairosStore((s) => s.messages)
}

export function useStreamingState(): {
  isStreaming: boolean
  streamingMessageId: string | null
} {
  return useKairosStore((s) => ({
    isStreaming: s.isStreaming,
    streamingMessageId: s.streamingMessageId,
  }))
}

// Run initial sync on store creation
syncHtmlTheme(useKairosStore.getState().theme)
