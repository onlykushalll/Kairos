export type AppMode = 'chat' | 'voice'

export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'recording'

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
  streaming?: boolean
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: number
  updatedAt: number
}

export interface McpTool {
  id: string
  name: string
  description: string
  enabled: boolean
  icon?: string
}

export interface BackendEvents {
  message_chunk: { conversationId: string; messageId: string; chunk: string }
  message_complete: { conversationId: string; message: Message }
  voice_state: { state: VoiceState }
  connection: { status: ConnectionStatus }
  tools_update: { tools: McpTool[] }
  error: { code: string; message: string }
  conversations_list: { conversations: Array<{id: number; title: string; started_at: string; ended_at: string|null; is_current: boolean}> }
  conversation_loaded: { sessionId: number; messages: Array<{role: string; content: string; timestamp: string}> }
  conversation_created: { sessionId: number }
  settings_data: { context: string; customInstructions: string }
  settings_saved: Record<string, never>
  service_toggled: { service: string; result: string }
  memory_stats: { stats: any; facts: string }
}

export interface SendMessagePayload {
  conversationId: string
  content: string
  assistantMessageId?: string
}

export interface SendAudioPayload {
  conversationId: string
  audio: string
  mimeType: string
}

export type BackendEventHandler<K extends keyof BackendEvents> = (
  payload: BackendEvents[K]
) => void
