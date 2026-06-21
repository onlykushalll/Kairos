import type {
  BackendEventHandler,
  BackendEvents,
  ConnectionStatus,
  SendAudioPayload,
  SendMessagePayload,
  VoiceState,
  ServerMessage,
  ClientMessage,
} from '@/types'

const DEFAULT_WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8765/ws'
const MOCK_MODE = import.meta.env.VITE_MOCK_BACKEND !== 'false'

type EventMap = {
  [K in keyof BackendEvents]: Set<BackendEventHandler<K>>
}

const MOCK_RESPONSES = [
  "I'm KAIROS — your temporal intelligence layer. How can I assist you today?",
  'Processing complete. The architecture looks solid — I can walk you through optimizations if you like.',
  "Voice channel active. I'm listening for your intent.",
  'Based on your context, I recommend starting with the WebSocket integration layer.',
]

export class KairosWebSocket {
  private ws: WebSocket | null = null
  private url: string
  private status: ConnectionStatus = 'disconnected'
  private mockMode = MOCK_MODE
  private handlers: EventMap = {
    message_chunk: new Set(),
    message_complete: new Set(),
    voice_state: new Set(),
    connection: new Set(),
    tools_update: new Set(),
    error: new Set(),
    conversations_list: new Set(),
    conversation_loaded: new Set(),
    conversation_created: new Set(),
    settings_data: new Set(),
    settings_saved: new Set(),
    service_toggled: new Set(),
    memory_stats: new Set(),
    ping: new Set(),
    message_cancelled: new Set(),
    btw_chunk: new Set(),
    mcp_consent_request: new Set(),
    mcp_glow_state: new Set(),
  }

  // Timer properties explicitly tracked at the class level
  private connectionTimeout: ReturnType<typeof setTimeout> | null = null
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private mockInterval: ReturnType<typeof setInterval> | null = null
  private mockStreamTimer: ReturnType<typeof setTimeout> | null = null
  private pingTimeoutTimer: ReturnType<typeof setInterval> | null = null
  
  // Explicit flag to check if disconnect was intentional
  private isIntentionalDisconnect = false
  private reconnectAttempts = 0
  private lastPingTime = 0

  constructor(url = DEFAULT_WS_URL) {
    this.url = url
  }

  get connectionStatus(): ConnectionStatus {
    return this.status
  }

  get isMockMode(): boolean {
    return this.mockMode
  }

  private clearConnectionTimers(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
    if (this.connectionTimeout) {
      clearTimeout(this.connectionTimeout)
      this.connectionTimeout = null
    }
  }

  private clearAllTimers(): void {
    this.clearConnectionTimers()
    if (this.mockInterval) {
      clearInterval(this.mockInterval)
      this.mockInterval = null
    }
    if (this.mockStreamTimer) {
      clearTimeout(this.mockStreamTimer)
      this.mockStreamTimer = null
    }
    this.clearPingTimeoutTimer()
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN || this.ws?.readyState === WebSocket.CONNECTING) {
      return
    }

    this.isIntentionalDisconnect = false
    this.clearConnectionTimers()
    this.setStatus('connecting')

    try {
      this.ws = new WebSocket(this.url)

      this.ws.onopen = () => {
        this.mockMode = false
        this.setStatus('connected')
        this.reconnectAttempts = 0
        this.lastPingTime = Date.now()

        if (this.connectionTimeout) {
          clearTimeout(this.connectionTimeout)
          this.connectionTimeout = null
        }

        // Start ping timeout checker
        if (this.pingTimeoutTimer) {
          clearInterval(this.pingTimeoutTimer)
        }
        this.pingTimeoutTimer = setInterval(() => {
          if (Date.now() - this.lastPingTime > 40000) {
            console.warn('[KAIROS] No ping received for 40 seconds. Timing out connection.')
            this.ws?.close()
          }
        }, 5000)

        const resumeId = localStorage.getItem('kairos_active_conv_id')
        this.send({
          type: 'client_ready',
          payload: {
            client: 'kairos-desktop',
            version: '0.1.0',
            resumeConversationId: resumeId ? Number(resumeId) : undefined
          }
        })
      }

      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data as string) as ServerMessage
          
          if (message.type === 'ping') {
            this.lastPingTime = Date.now()
            this.send({ type: 'pong', payload: {} })
            this.emit('ping', message.payload)
            return
          }
          if (message.type === 'message_cancelled') {
            this.emit('message_cancelled', message.payload)
            return
          }

          switch (message.type) {
            case 'message_chunk':
              this.emit('message_chunk', message.payload)
              break
            case 'message_complete':
              this.emit('message_complete', message.payload)
              break
            case 'btw_chunk':
              this.emit('btw_chunk', message.payload)
              break
            case 'voice_state':
              this.emit('voice_state', message.payload)
              break
            case 'connection':
              this.emit('connection', message.payload)
              break
            case 'tools_update':
              this.emit('tools_update', message.payload)
              break
            case 'error':
              this.emit('error', message.payload)
              break
            case 'conversations_list':
              this.emit('conversations_list', message.payload)
              break
            case 'conversation_loaded':
              this.emit('conversation_loaded', message.payload)
              break
            case 'conversation_created':
              this.emit('conversation_created', message.payload)
              break
            case 'settings_data':
              this.emit('settings_data', message.payload)
              break
            case 'settings_saved':
              this.emit('settings_saved', message.payload)
              break
            case 'service_toggled':
              this.emit('service_toggled', message.payload)
              break
            case 'memory_stats':
              this.emit('memory_stats', message.payload)
              break
            case 'mcp_consent_request':
              this.emit('mcp_consent_request', message.payload)
              break
            case 'mcp_glow_state':
              this.emit('mcp_glow_state', message.payload)
              break
            default: {
              const _exhaustiveCheck: never = message
              console.warn('[KAIROS] Unknown WebSocket message type:', _exhaustiveCheck)
            }
          }
        } catch (err) {
          console.warn('[KAIROS] Invalid WebSocket message', err)
        }
      }

      this.ws.onclose = () => {
        this.ws = null
        this.enableMockMode()
        this.clearPingTimeoutTimer()
        if (this.connectionTimeout) {
          clearTimeout(this.connectionTimeout)
          this.connectionTimeout = null
        }
        if (!this.isIntentionalDisconnect) {
          this.scheduleReconnect()
        }
      }

      this.ws.onerror = () => {
        this.enableMockMode()
        this.clearPingTimeoutTimer()
      }

      this.connectionTimeout = setTimeout(() => {
        this.connectionTimeout = null
        if (this.ws?.readyState === WebSocket.CONNECTING) {
          this.ws.close()
          this.enableMockMode()
        }
      }, 3000)
    } catch {
      this.enableMockMode()
    }
  }

  private clearPingTimeoutTimer(): void {
    if (this.pingTimeoutTimer) {
      clearInterval(this.pingTimeoutTimer)
      this.pingTimeoutTimer = null
    }
  }

  disconnect(): void {
    this.isIntentionalDisconnect = true
    this.clearAllTimers()
    this.clearPingTimeoutTimer()
    this.ws?.close()
    this.ws = null
    this.setStatus('disconnected')
  }

  on<K extends keyof BackendEvents>(event: K, handler: BackendEventHandler<K>): () => void {
    this.handlers[event].add(handler as BackendEventHandler<K>)
    return () => this.handlers[event].delete(handler as BackendEventHandler<K>)
  }

  sendUserMessage(payload: SendMessagePayload): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'send_message', payload })
      return
    }
    if (this.mockMode) this.mockStreamResponse(payload)
  }

  cancelMessage(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'cancel_message', payload: {} })
    }
  }

  sendBtwMessage(payload: { history: Array<{role: string; content: string}>; includeContext: boolean; mainConversationId: string | null; model?: string }): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'btw_message', payload })
      return
    }
    if (this.mockMode) {
      this.mockBtwStreamResponse(payload)
    }
  }

  cancelBtwMessage(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'btw_cancel', payload: {} })
    }
  }

  sendMcpConsentResponse(approved: boolean): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'mcp_consent_response', payload: { approved } })
    }
  }

  sendAudioChunk(payload: SendAudioPayload): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'send_audio', payload })
      return
    }
    if (this.mockMode) {
      this.clearAllTimers()
      this.emitVoiceState('thinking')
      
      this.mockStreamTimer = setTimeout(() => {
        this.mockStreamTimer = null
        this.mockStreamResponse({
          conversationId: payload.conversationId,
          content: 'Voice input received.',
        })
      }, 1000)
    }
  }

  updateVoiceState(state: VoiceState): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.send({ type: 'voice_state', payload: { state } })
    }
    this.emitVoiceState(state)
  }

  requestVoiceState(): void {
    this.send({ type: 'get_voice_state', payload: {} })
  }

  listConversations(): void {
    this.send({ type: 'list_conversations', payload: {} })
  }

  loadConversation(sessionId: number): void {
    this.send({ type: 'load_conversation', payload: { sessionId } })
  }

  newConversation(): void {
    this.send({ type: 'new_conversation', payload: {} })
  }

  getSettings(): void {
    this.send({ type: 'get_settings', payload: {} })
  }

  saveSettings(payload: { context?: string; customInstructions?: string }): void {
    this.send({ type: 'save_settings', payload })
  }

  toggleService(service: string, action: 'start' | 'stop'): void {
    this.send({ type: 'toggle_service', payload: { service, action } })
  }

  getMemoryStats(): void {
    this.send({ type: 'memory_stats', payload: {} })
  }

  private send(data: ClientMessage): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    }
  }

  private enableMockMode(): void {
    this.mockMode = true
    this.setStatus('disconnected')
  }

  private emitVoiceState(state: VoiceState): void {
    this.emit('voice_state', { state })
  }

  private mockStreamResponse(payload: SendMessagePayload): void {
    this.clearAllTimers()

    const response = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
    const messageId = payload.assistantMessageId ?? `mock-${Date.now()}`
    const { conversationId } = payload

    this.emitVoiceState('thinking')

    const thinkingDelay = Math.floor(Math.random() * (800 - 500 + 1)) + 500

    this.mockStreamTimer = setTimeout(() => {
      this.mockStreamTimer = null
      this.emitVoiceState('speaking')

      const tokens = response.match(/\S+\s*/g) || []
      let tokenIndex = 0

      const sendNextToken = () => {
        if (tokenIndex >= tokens.length) {
          this.emit('message_complete', {
            conversationId,
            message: {
              id: messageId,
              role: 'assistant',
              content: response,
              timestamp: Date.now(),
              streaming: false,
            },
          })
          this.emitVoiceState('idle')
          return
        }

        const token = tokens[tokenIndex]
        this.emit('message_chunk', { conversationId, messageId, chunk: token })
        tokenIndex++

        const baseDelay = Math.floor(Math.random() * (90 - 40 + 1)) + 40
        const trimmed = token.trim()
        let extraDelay = 0
        if (/[.!?]$/.test(trimmed)) {
          extraDelay = Math.floor(Math.random() * (400 - 200 + 1)) + 200
        }

        this.mockStreamTimer = setTimeout(sendNextToken, baseDelay + extraDelay)
      }

      sendNextToken()
    }, thinkingDelay)
  }

  private mockBtwStreamResponse(_payload: { history: Array<{role: string; content: string}> }): void {
    const text = "I'm your By-The-Way side assistant (Mock Mode). I am running in parallel using Mistral Large."
    const tokens = text.match(/\S+\s*/g) || []
    let idx = 0
    const stream = () => {
      if (idx >= tokens.length) {
        this.emit('btw_chunk', { chunk: '', isComplete: true })
        return
      }
      this.emit('btw_chunk', { chunk: tokens[idx], isComplete: false })
      idx++
      setTimeout(stream, 50)
    }
    setTimeout(stream, 200)
  }

  private emit<K extends keyof BackendEvents>(event: K, payload: BackendEvents[K]): void {
    this.handlers[event].forEach((handler) => handler(payload))
  }

  private setStatus(status: ConnectionStatus): void {
    this.status = status
    this.emit('connection', { status })
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return
    const delay = Math.min(Math.pow(2, this.reconnectAttempts) * 1000, 30000)
    console.log(`[KAIROS] Scheduling reconnect in ${delay}ms (Attempt ${this.reconnectAttempts + 1})`)
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null
      this.reconnectAttempts++
      this.connect()
    }, delay)
  }
}

export const wsClient = new KairosWebSocket()

