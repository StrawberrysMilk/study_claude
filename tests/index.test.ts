import { describe, expect, it } from 'vitest'
import { createGreeting } from '../src/index'

describe('createGreeting', () => {
  it('uses a default name', () => {
    expect(createGreeting()).toBe('Hello, world!')
  })

  it('uses the provided name', () => {
    expect(createGreeting({ name: 'Claude' })).toBe('Hello, Claude!')
  })
})
