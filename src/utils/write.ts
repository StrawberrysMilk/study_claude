import pc from 'picocolors'
import { runWrite } from '../core/tools'

export async function writeJSONFile(opts: { path: string, content: unknown }): Promise<void> {
  const { path, content: optsContent } = opts
  const content = JSON.stringify(optsContent)
  await runWrite({ path, content })
  console.log(pc.yellow(`Wrote ${content.length} bytes to ${path}`))
}
