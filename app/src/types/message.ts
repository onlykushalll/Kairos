export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
  streaming?: boolean
  status?: 'sent' | 'streaming' | 'complete' | 'failed' | 'cancelled'
}
