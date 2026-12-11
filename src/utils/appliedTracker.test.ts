import { describe, it, expect } from 'vitest'
import { appliedKey } from './appliedTracker'

describe('appliedKey', () => {
  it('lowercases the title and appends the year', () => {
    expect(appliedKey('The Matrix', 1999)).toBe('the matrix|1999')
  })

  it('uses an empty year segment when year is omitted', () => {
    expect(appliedKey('Dune')).toBe('dune|')
  })

  it('keeps year 0 (nullish coalescing, not falsy)', () => {
    expect(appliedKey('X', 0)).toBe('x|0')
  })

  it('is case-insensitive on the title', () => {
    expect(appliedKey('ALIEN', 1979)).toBe(appliedKey('alien', 1979))
  })

  it('does not trim the title', () => {
    expect(appliedKey(' A ', 2000)).toBe(' a |2000')
  })

  it('distinguishes the same title with different years', () => {
    expect(appliedKey('Dune', 1984)).not.toBe(appliedKey('Dune', 2021))
  })
})
