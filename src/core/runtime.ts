import path from 'node:path'
import process from 'node:process'
import Anthropic from '@anthropic-ai/sdk'
import { config } from 'dotenv'
import 'dotenv/config'

export const WORKDIR: string = process.cwd()
config({ path: path.join(WORKDIR, '.env'), override: true, quiet: true })

export const MODEL: string = process.env.MODEL_ID || process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514'

export const client: Anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN,
  baseURL: process.env.ANTHROPIC_BASE_URL,
})
