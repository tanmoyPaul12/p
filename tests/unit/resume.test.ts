/**
 * Checks that the résumé PDF linked by content.ts exists and is a valid PDF.
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { site } from '../../app/src/data/content'

describe('résumé PDF', () => {
  const pdf = site.resume.replace(/^\//, '')
  it('exists at the path the portfolio links to, and is a real PDF', () => {
    expect(existsSync(pdf)).toBe(true)
    expect(readFileSync(pdf).subarray(0, 5).toString()).toBe('%PDF-')
    expect(statSync(pdf).size).toBeGreaterThan(10_000)
  })
})
