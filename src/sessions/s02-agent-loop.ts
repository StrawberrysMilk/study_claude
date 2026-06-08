import type { PromptOpts } from '../types'
import { config } from 'dotenv'
import pc from 'picocolors'
import { initPrompt, resolvePrompt, welcome } from '../core'
import { agentLoop } from '../core/agent-loop'
import { BASE_HANDLERS, BASE_TOOLS } from '../core/tools'
import 'dotenv/config'

config({ override: true, quiet: true })

async function prompt(opts: PromptOpts) {
  const { readLine, history } = opts
  readLine.question(pc.cyan('02>>'), async (query: string) => {
    const shouldContinue = initPrompt({ query, readLine, history })
    if (!shouldContinue)
      return

    try {
      await agentLoop(history, {
        tools: BASE_TOOLS,
        handlers: BASE_HANDLERS,
      })
    }
    catch (e) {
      console.error(pc.red(e as string))
    }
    await resolvePrompt({ history, fileName: '02-tool-use', readLine, prompt })
  })
}

prompt(welcome({ section: 's02 - Tool Use', desc: 'Add tools = add a handler' }))
