import { describe, expect, it } from 'vitest'
import generateCode from '../../server/utils/generate-code'

describe('generateCode', () => {
  it('generates numeric code of requested length', () => {
    const code = generateCode(6, 'numeric')
    expect(code).toMatch(/^\d{6}$/)
  })

  it('generates alphanumeric code of requested length', () => {
    const code = generateCode(8, 'alphanumeric')
    expect(code).toMatch(/^[A-Za-z0-9]{8}$/)
  })
})