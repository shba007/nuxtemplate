import * as z from 'zod'

export const pushSubscriptionSchema = z.object({
  endpoint: z.url('Please provide a valid endpoint'),
  expirationTime: z.number().nullish(),
  keys: z.object({
    p256dh: z.string().nonempty('Please provide the p256dh key'),
    auth: z.string().nonempty('Please provide the auth key'),
  }),
})

export const pushNotificationSchema = z.object({
  title: z.string().nonempty('Please provide a title'),
  body: z.string().nonempty('Please provide a body'),
  url: z.string().nonempty('Please provide a url'),
  icon: z.string().optional(),
})

export type NotificationSubscription = z.infer<typeof pushSubscriptionSchema>
export type PushNotification = z.infer<typeof pushNotificationSchema>