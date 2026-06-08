import type { TODOEnum } from './planning/todo'

export interface PromptOpts {
  readLine: readline.interface
  history: Message[]
}

export interface Message {
  role: 'user' | 'assistant'
  content: ContentBlock
}

export type ContentBlock = TextBlock | ToolUseBlock | ToolResultBlock

interface TextDecoder {
  type: 'text'
  text: string
}

interface ToolUseBlock {
  type: 'tool_use'
  id: string
  name: string
  input: Record<string, unknown>
}

interface ToolResultBlock {
  type: 'tool_result'
  tool_use_id: string
  content: string
  is_error?: string
}

export type ToolHandler = (input: Record<string, unknown>) => string | Promise<string>

export interface ToolDefinition {
  name: string
  description: string
  input_schema: ToolInputSchema
}

export interface ToolInputSchema {
  type: 'object' | 'array' | 'string' | 'integer'
  properties?: Record<string, ToolProperty>
  required?: string[]
}

export interface ToolProperty extends ToolInputSchema {
  description?: string
  enum?: string[]
  items?: ToolProperty
}

export interface AgentLoopOptions {
  tools: ToolDefinition[]
  handlers: Record<string, ToolHandler>
  system?: string
  todoManager?: todoManager
}

/* ==================== TODO ==================== */
export interface TodoItem {
  id: string
  content: string
  status: TODOEnum
  activeForm?: string
}

export interface PlanningState {
  items: TodoItem[]
  roundSinceUpdate: number
}
