import { sendNotification, setVapidDetails } from 'web-push'

export async function sendPushNotification(payload: PushNotification, subscriptions: NotificationSubscription[]) {
  try {
    const config = useRuntimeConfig()

    setVapidDetails(config.private.vapidSubject, config.public.vapidKey, config.private.vapidKey)

    await Promise.allSettled(subscriptions.map((sub) => sendNotification(sub, JSON.stringify(payload))))

    return true
  } catch (error) {
    console.error('function sendPushNotification', error)
    return false
  }
}

export default defineEventHandler(async (event) => {
  try {
    requireServerToken(event)

    const { id } = getRouterParams(event)
    const body = await readValidBody(event, pushNotificationSchema)
    const notificationStorage = useStorage<NotificationSubscription>('data:subscription:notification')

    const subscription = (await notificationStorage.getItems(await notificationStorage.getKeys())).flatMap(({ value }) => value).filter(({ keys }) => keys.auth === id)
    const success = await sendPushNotification(body, subscription)

    return { success }
  } catch (error: unknown) {
    if (error instanceof Error && 'statusCode' in error) {
      throw error
    }

    console.error('API notification/push/[id]/send POST', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Some Unknown Error Found',
    })
  }
})