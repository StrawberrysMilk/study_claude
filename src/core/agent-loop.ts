import type Anthropic from '@anthropic-ai/sdk'
import type { AgentLoopOptions, ContentBlock, Message, ToolHandler, ToolResultBlock } from '../types'
import pc from 'picocolors'
import { convertTools } from '.'
import { client, MODEL, WORKDIR } from './runtime'

export async function agentLoop(messages: Message[], options: AgentLoopOptions): Promise<void> {
  const { handlers, todoManager, tools } = options
  const system = options.system ?? `You are a coding agent at ${WORKDIR}, use tools to solve tasks. Act, don't explain.`
  const anthropicTools = convertTools(tools)
  console.log(handlers, todoManager, 'handlers, todoManager')
  while (true) {
    // 1. 调用 LLM
    const response = await client.messages.create({
      model: MODEL,
      system,
      messages,
      tools: anthropicTools,
      max_tokens: 8000,
    })

    // 2. 记录 assistant 回复
    messages.push({
      role: 'assistant',
      content: response.content as ContentBlock[],
    })

    // 3. 如果模型决定停止，退出循环
    if (response.stop_reason !== 'tool_use')
      return

    // 4. 执行工具
    let useTodo = false
    const results = await execTool(response, {
      handlers,
      finalCallBack: (toolBlock) => {
        if (toolBlock.name === 'todo') {
          useTodo = true
        }
      },
    })

    // todo 提醒机制
    if (todoManager) {
      if (!useTodo) {
        todoManager.noteRoundWithoutUpdate()
        const reminder = todoManager.reminder()
        if (reminder) {
          // 提醒插入到 results 开头
          results.unshift({ type: 'text', text: reminder })
          console.log(pc.magenta(reminder))
        }
      }
    }

    // 5. 将结果追加回消息
    messages.push({ role: 'user', content: results })
  }
}

export function extractTextReply(message: Message[]): void {
  const lastContent = message.at(-1)?.content
  let output = ''
  if (Array.isArray(lastContent)) {
    for (const block of lastContent) {
      if (block.type === 'text') {
        output += block.text
      }
    }
  }
  console.log(output)
}

export async function execTool(
  response: Anthropic.Message,
  context: {
    handlers: Record<string, ToolHandler>
    finalCallBack?: (toolBlock: ContentBlock) => void
  },
): Promise<Array<ContentBlock>> {
  const results: ToolResultBlock[] = []
  for (const block of response.content) {
    // 1. 排除边界条件
    if (block.type !== 'tool_use')
      continue
    const { handlers, finalCallBack } = context
    const toolBlock = block

    // 2. 解析到具体的 执行函数 >> runBash
    const handler = handlers[toolBlock.name]
    if (!handler) {
      console.log(pc.red(`Unknow tools:${toolBlock.name}`))
      results.push({
        type: 'tool_result',
        tool_use_id: toolBlock.id,
        content: `Error: Unknow tools:${toolBlock.name}`,
      })
      continue
    }
    // 打印工具调用
    console.log(pc.yellow(toolBlock.name))

    // 3. 执行工具
    const output = await handler(toolBlock.input as Record<string, unknown>)
    console.log(output.slice(0, 200))

    // 4. 拼接输出结果
    results.push({
      type: 'tool_result',
      tool_use_id: toolBlock.id,
      content: output.slice(0, 50_000), // 限制输出的长度
    })

    // 执行结束回调
    finalCallBack?.(toolBlock)
  }
  return results
}
