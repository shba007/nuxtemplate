import { describe, expect, it } from 'vitest'
import { pushNotificationSchema, pushSubscriptionSchema } from '../../shared/types/notification'

const subscription = { endpoint: 'https://push.example.com/1', expirationTime: null, keys: { p256dh: 'key', auth: 'id' } }

describe('pushSubscriptionSchema', () => {
  it('accepts a browser subscription', () => {
    expect(pushSubscriptionSchema.safeParse(subscription).success).toBe(true)
  })

  it('rejects a missing auth key and an invalid endpoint', () => {
    expect(pushSubscriptionSchema.safeParse({ ...subscription, keys: { p256dh: 'key' } }).success).toBe(false)
    expect(pushSubscriptionSchema.safeParse({ ...subscription, endpoint: 'nope' }).success).toBe(false)
  })
})

describe('pushNotificationSchema', () => {
  it('requires title, body, and url', () => {
    expect(pushNotificationSchema.safeParse({ title: 'Hello', body: 'Test', url: '/' }).success).toBe(true)
    expect(pushNotificationSchema.safeParse({ title: 'Hello' }).success).toBe(false)
  })
})