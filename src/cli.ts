#!/usr/bin/env node
import { cac } from 'cac'
import { config } from 'dotenv'
import pc from 'picocolors'
import { createGreeting } from './index'

config()

const cli = cac('study-claude')

cli
  .command('[name]', 'Print a greeting')
  .option('--shout', 'Print the greeting in uppercase')
  .action((name: string | undefined, options: { shout?: boolean }) => {
    const greeting = createGreeting({ name })
    const output = options.shout ? greeting.toUpperCase() : greeting

    console.log(pc.green(output))
  })

cli.help()
cli.version('0.1.0')
cli.parse()
