import { sendPushNotification } from './[id]/send.post'

export default defineEventHandler(async (event) => {
  try {
    requireServerToken(event)

    const body = await readValidBody(event, pushNotificationSchema)
    const notificationStorage = useStorage<NotificationSubscription>('data:subscription:notification')

    const subscriptions = (await notificationStorage.getItems(await notificationStorage.getKeys())).flatMap(({ value }) => value)
    const success = await sendPushNotification(body, subscriptions)

    return { success }
  } catch (error: unknown) {
    if (error instanceof Error && 'statusCode' in error) {
      throw error
    }

    console.error('API notification/push/send POST', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Some Unknown Error Found',
    })
  }
})