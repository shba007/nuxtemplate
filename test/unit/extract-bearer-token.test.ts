import { describe, expect, it } from 'vitest'
import extractBearerToken from '../../server/utils/extract-bearer-token'

describe('extractBearerToken', () => {
  it('returns token for valid Bearer header', () => {
    expect(extractBearerToken('Bearer abc123')).toBe('abc123')
  })

  it('returns null for missing or malformed header', () => {
    expect(extractBearerToken(undefined)).toBeNull()
    expect(extractBearerToken('')).toBeNull()
    expect(extractBearerToken('Basic abc123')).toBeNull()
    expect(extractBearerToken('Bearer')).toBeNull()
    expect(extractBearerToken('Bearer a b')).toBeNull()
  })
})