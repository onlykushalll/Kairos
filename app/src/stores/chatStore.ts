import { create } from 'zustand'
import { generateId } from '@/lib/utils'
import type { Conversation, Message } from '@/lib/backend/types'

const seedConversations: Conversation[] = [
  {
    id: 'conv-1',
    title: 'System architecture review',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 3600000,
    messages: [],
  },
  {
    id: 'conv-2',
    title: 'Voice pipeline design',
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 7200000,
    messages: [],
  },
  {
    id: 'conv-3',
    title: 'Morning briefing',
    createdAt: Date.now() - 259200000,
    updatedAt: Date.now() - 86400000,
    messages: [],
  },
]

interface ChatState {
  conversations: Conversation[]
  activeConversationId: string | null
  isStreaming: boolean
  createConversation: () => string
  setActiveConversation: (id: string) => void
  addMessage: (conversationId: string, message: Omit<Message, 'id' | 'timestamp'>) => string
  appendToMessage: (conversationId: string, messageId: string, chunk: string) => void
  finalizeMessage: (conversationId: string, messageId: string) => void
  setStreaming: (streaming: boolean) => void
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: seedConversations,
  activeConversationId: seedConversations[0]?.id ?? null,
  isStreaming: false,

  createConversation: () => {
    const id = generateId()
    const conv: Conversation = {
      id,
      title: 'New conversation',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    set((s) => ({
      conversations: [conv, ...s.conversations],
      activeConversationId: id,
    }))
    return id
  },

  setActiveConversation: (id) => set({ activeConversationId: id }),

  addMessage: (conversationId, message) => {
    const messageId = generateId()
    const fullMessage: Message = {
      ...message,
      id: messageId,
      timestamp: Date.now(),
    }
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: [...c.messages, fullMessage],
              updatedAt: Date.now(),
              title:
                c.messages.length === 0 && message.role === 'user'
                  ? message.content.slice(0, 40) + (message.content.length > 40 ? '…' : '')
                  : c.title,
            }
          : c
      ),
    }))
    return messageId
  },

  appendToMessage: (conversationId, messageId, chunk) => {
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, content: m.content + chunk } : m
              ),
            }
          : c
      ),
    }))
  },

  finalizeMessage: (conversationId, messageId) => {
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, streaming: false } : m
              ),
            }
          : c
      ),
      isStreaming: false,
    }))
  },

  setStreaming: (streaming) => set({ isStreaming: streaming }),
}))

export function getActiveConversation(): Conversation | undefined {
  const { conversations, activeConversationId } = useChatStore.getState()
  return conversations.find((c) => c.id === activeConversationId)
}
