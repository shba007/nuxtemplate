import { describe, expect, it } from 'vitest'
import changeCase from '../../shared/utils/change-case'

describe('changeCase', () => {
  it('returns empty string for empty input', () => {
    expect(changeCase('', 'sentence')).toBe('')
    expect(changeCase('', 'lower')).toBe('')
  })

  it('converts to sentence case', () => {
    expect(changeCase('hELLO wORLD', 'sentence')).toBe('Hello world')
  })

  it('converts to lower case', () => {
    expect(changeCase('NuxTemplate', 'lower')).toBe('nuxtemplate')
  })
})