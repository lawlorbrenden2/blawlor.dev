import { describe, expect, it } from 'vitest'
import { initialCount, transitionCount } from './engine'

describe('counter engine', () => {
  it('starts at zero', () => {
    expect(initialCount).toBe(0)
  })
  it('increments the current count', () => {
    expect(transitionCount(0, 'increment')).toBe(1)
    expect(transitionCount(-1, 'increment')).toBe(0)
  })
  it('decrements and allows negative counts', () => {
    expect(transitionCount(2, 'decrement')).toBe(1)
    expect(transitionCount(0, 'decrement')).toBe(-1)
  })
  it('resets positive, negative, and zero counts', () => {
    for (const count of [12, -5, 0]) {
      expect(transitionCount(count, 'reset')).toBe(initialCount)
    }
  })
  it('composes transitions without modifying an earlier value', () => {
    const before = 4
    const after = transitionCount(before, 'increment')
    expect(transitionCount(after, 'decrement')).toBe(before)
    expect(before).toBe(4)
  })
})