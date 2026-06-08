import type { Anthropic } from '@anthropic-ai/sdk'
import type { Message, PromptOpts, ToolDefinition } from '../types'
import process from 'node:process'
import readline from 'node:readline'
import pc from 'picocolors'
import { writeJSONFile } from '../utils/write'
import { WORKDIR } from './runtime'

export function convertTools(tools: ToolDefinition[]): Anthropic.Messages.Tool[] {
  return tools.map(t => ({
    name: t.name,
    description: t.description,
    input_schema: t.input_schema as Anthropic.Messages.Tool.InputSchema,
  }))
}

export function welcome(opts: { section: string, desc: string }): { history: Array<Message>, readLine: readline.Interface } {
  const { section, desc } = opts
  console.info(pc.cyan('╔════════════════════════════════════╗'))
  console.info(pc.cyan(`║  ${section}${' '.repeat(38 - 4 - section.length)}║`))
  console.info(pc.cyan(`║  "${desc}"${' '.repeat(38 - 6 - desc.length)}║`))
  console.info(pc.cyan('╚════════════════════════════════════╝'))
  console.info()

  checkAPIKey()

  const history: Message[] = []
  const readLine = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  return { history, readLine }
}

/**
 * 检查 API Key
 */
export function checkAPIKey(): void {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    console.error(pc.red('API key not set'))
    console.error(pc.red('Please copy .env.example to .env and add your API key'))
    process.exit(1)
  }
  else {
    console.log(`Working directory: ${WORKDIR}`)
    console.log('Type "q" or "exit" to quit.\n')
  }
}

export function exit(trimmed: string, readLine: readline.Interface): boolean {
  if (!['q', 'exit', ''].includes(trimmed))
    return false
  readLine.close()
  console.log('Goodbye')
  return true
}

export function initPrompt(opts: { query: string, readLine: readline.Interface, history: Message[] }): boolean {
  const { query, readLine, history } = opts
  const trimmed = query.trim().toLocaleLowerCase()
  if (exit(trimmed, readLine))
    return false
  history.push({ role: 'user', content: query })
  return true
}

export async function resolvePrompt(opts: {
  history: Array<Message>
  fileName?: string
  readLine: readline.Interface
  prompt: (opts: PromptOpts) => Promise<void>
}): Promise<void> {
  const { history, fileName, readLine, prompt } = opts
  const readLineState = readLine as readline.Interface & { closed?: boolean }
  console.log(JSON.stringify(history))
  if (fileName)
    await writeJSONFile({ path: `./.tmp/${fileName}.json`, content: history })
  if (readLineState.closed)
    return
  await prompt({ history, readLine })
}
