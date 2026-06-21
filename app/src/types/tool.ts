export interface Tool {
  id: string
  name: string
  description: string
  enabled: boolean
  icon?: string
  tools?: string[]
}
