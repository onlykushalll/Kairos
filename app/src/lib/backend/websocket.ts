import type {
  BackendEventHandler,
  BackendEvents,
  ConnectionStatus,
  SendAudioPayload,
  SendMessagePayload,
} from './types'

const DEFAULT_WS_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8765'

type EventMap = {
  [K in keyof BackendEvents]: Set<BackendEventHandler<K>>
}

class KairosBackend {
  private ws: WebSocket | null = null
  private url: string
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private status: ConnectionStatus = 'disconnected'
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
  }

  constructor(url = DEFAULT_WS_URL) {
    this.url = url
  }

  get connectionStatus(): ConnectionStatus {
    return this.status
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN || this.ws?.readyState === WebSocket.CONNECTING) {
      return
    }

    this.setStatus('connecting')

    try {
      this.ws = new WebSocket(this.url)

      this.ws.onopen = () => {
        this.setStatus('connected')
        this.send({ type: 'client_ready', payload: { client: 'kairos-desktop', version: '0.1.0' } })
      }

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data as string) as {
            type: keyof BackendEvents
            payload: BackendEvents[keyof BackendEvents]
          }
          this.emit(data.type, data.payload as never)
        } catch {
          console.warn('[KAIROS] Invalid WebSocket message')
        }
      }

      this.ws.onclose = () => {
        this.setStatus('disconnected')
        this.scheduleReconnect()
      }

      this.ws.onerror = () => {
        this.setStatus('error')
      }
    } catch {
      this.setStatus('error')
      this.scheduleReconnect()
    }
  }

  disconnect(): void {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)
    this.ws?.close()
    this.ws = null
    this.setStatus('disconnected')
  }

  on<K extends keyof BackendEvents>(event: K, handler: BackendEventHandler<K>): () => void {
    this.handlers[event].add(handler as BackendEventHandler<K>)
    return () => this.handlers[event].delete(handler as BackendEventHandler<K>)
  }

  sendMessage(payload: SendMessagePayload): void {
    this.send({ type: 'send_message', payload })
  }

  sendAudio(payload: SendAudioPayload): void {
    this.send({ type: 'send_audio', payload })
  }

  requestVoiceState(): void {
    this.send({ type: 'get_voice_state', payload: {} })
  }

  private send(data: unknown): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.warn('[KAIROS] WebSocket not connected — message queued locally only')
    }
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
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null
      this.connect()
    }, 5000)
  }
}

export const backend = new KairosBackend()
