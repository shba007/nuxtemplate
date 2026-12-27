import { describe, expect, it } from 'vitest'
import isValidServerToken from '../../server/utils/is-valid-server-token'

describe('isValidServerToken', () => {
  it('accepts the configured key', () => {
    expect(isValidServerToken('Bearer example', 'example')).toBe(true)
  })

  it('rejects a wrong or missing token', () => {
    expect(isValidServerToken('Bearer wrong', 'example')).toBe(false)
    expect(isValidServerToken(undefined, 'example')).toBe(false)
  })

  it('rejects every request when no key is configured', () => {
    expect(isValidServerToken('Bearer example', '')).toBe(false)
    expect(isValidServerToken('Bearer ', '')).toBe(false)
    expect(isValidServerToken(undefined, undefined)).toBe(false)
  })
})