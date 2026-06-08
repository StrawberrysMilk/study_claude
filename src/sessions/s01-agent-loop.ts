import type { PromptOpts, ToolDefinition, ToolHandler } from '../types'
import { config } from 'dotenv'
import pc from 'picocolors'
import { initPrompt, resolvePrompt, welcome } from '../core'
import { agentLoop } from '../core/agent-loop'
import { BASE_TOOLS, runBash } from '../core/tools'

config({ override: true, quiet: true })
const TOOLS: ToolDefinition[] = [BASE_TOOLS[0]]
const HANDLERS: Record<string, ToolHandler> = { bash: runBash }

async function prompt(opts: PromptOpts) {
  const { readLine, history } = opts
  readLine.question(pc.cyan('01>>'), async (query: string) => {
    const shouldContinue = initPrompt({ query, readLine, history })
    if (!shouldContinue)
      return

    try {
      await agentLoop(history, {
        tools: TOOLS,
        handlers: HANDLERS,
      })
    }
    catch (e) {
      console.error(pc.red(e as string))
    }
    await resolvePrompt({ history, fileName: '01-Agent-loop', readLine, prompt })
  })
}

prompt(welcome({ section: 's01 - Agent Loop', desc: 'One loop & Bash is all you need' }))
