import type { H3Event } from 'h3'

export default function (event: H3Event) {
  const { serverValidationKey } = useRuntimeConfig(event).private

  if (!isValidServerToken(getRequestHeader(event, 'authorization'), serverValidationKey)) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
      message: 'Invalid or missing API token',
    })
  }
}