import { describe, expect, it } from 'vitest'
import { emailFormSchema, userFormSchema } from '../../shared/types/auth'

describe('emailFormSchema', () => {
  it('accepts valid email with optional otp', () => {
    expect(emailFormSchema.safeParse({ email: 'dev@example.com' }).success).toBe(true)
    expect(emailFormSchema.safeParse({ email: 'dev@example.com', otp: 'AB12CD34' }).success).toBe(true)
  })

  it('rejects invalid email', () => {
    expect(emailFormSchema.safeParse({ email: 'not-an-email' }).success).toBe(false)
  })
})

describe('userFormSchema', () => {
  it('accepts valid user profile', () => {
    const result = userFormSchema.safeParse({
      name: 'Alex Rivera',
      dob: '1998-05-14',
      gender: 'male',
      phone: '+14155550198',
    })
    expect(result.success).toBe(true)
  })

  it('rejects invalid phone and short name', () => {
    expect(
      userFormSchema.safeParse({
        name: 'A',
        dob: '',
        gender: 'other',
        phone: '123',
      }).success
    ).toBe(false)
  })
})