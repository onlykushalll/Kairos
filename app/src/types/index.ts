export type { AppMode, VoiceState, ConnectionStatus } from './app'
export type { Message } from './message'
export type { Conversation } from './conversation'
export type { Tool } from './tool'

import type { Message } from './message'
import type { Tool } from './tool'
import type { ConnectionStatus, VoiceState } from './app'

export interface BackendEvents {
  message_chunk: { conversationId: string; messageId: string; chunk: string }
  message_complete: { conversationId: string; message: Message }
  voice_state: { state: VoiceState }
  connection: { status: ConnectionStatus }
  tools_update: { tools: Tool[] }
  error: { code: string; message: string }
  conversations_list: { conversations: Array<{id: number; title: string; started_at: string; ended_at: string|null; is_current: boolean}> }
  conversation_loaded: { sessionId: number; messages: Array<{role: string; content: string; timestamp: string}> }
  conversation_created: { sessionId: number }
  settings_data: { context: string; customInstructions: string }
  settings_saved: Record<string, never>
  service_toggled: { service: string; result: string }
  memory_stats: { stats: any; facts: string }
  ping: Record<string, never>
  message_cancelled: Record<string, never>
  btw_chunk: { chunk: string; isComplete: boolean; error?: string }
  mcp_consent_request: { tool_name: string; arguments: any }
  mcp_glow_state: { active: boolean; tool_name: string }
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

export type ServerMessage = {
  [K in keyof BackendEvents]: {
    type: K
    payload: BackendEvents[K]
  }
}[keyof BackendEvents]

export type ClientMessage =
  | { type: 'client_ready'; payload: { client: string; version: string; resumeConversationId?: number } }
  | { type: 'send_message'; payload: SendMessagePayload }
  | { type: 'send_audio'; payload: SendAudioPayload }
  | { type: 'voice_state'; payload: { state: VoiceState } }
  | { type: 'get_voice_state'; payload: Record<string, never> }
  | { type: 'list_conversations'; payload: Record<string, never> }
  | { type: 'load_conversation'; payload: { sessionId: number } }
  | { type: 'new_conversation'; payload: Record<string, never> }
  | { type: 'get_settings'; payload: Record<string, never> }
  | { type: 'save_settings'; payload: { context?: string; customInstructions?: string } }
  | { type: 'toggle_service'; payload: { service: string; action: 'start' | 'stop' } }
  | { type: 'memory_stats'; payload: Record<string, never> }
  | { type: 'cancel_message'; payload: Record<string, never> }
  | { type: 'pong'; payload: Record<string, never> }
  | { type: 'btw_message'; payload: { history: Array<{role: string; content: string}>; includeContext: boolean; mainConversationId: string | null; model?: string } }
  | { type: 'btw_cancel'; payload: Record<string, never> }
  | { type: 'mcp_consent_response'; payload: { approved: boolean } }


