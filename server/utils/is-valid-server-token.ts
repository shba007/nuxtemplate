import { createHash, timingSafeEqual } from 'node:crypto'
import extractBearerToken from './extract-bearer-token'

const digest = (value: string) => createHash('sha256').update(value).digest()

export default function (headerValue: string | undefined, validationKey: string | undefined): boolean {
  const token = extractBearerToken(headerValue)
  if (!token || !validationKey) return false
  return timingSafeEqual(digest(token), digest(validationKey))
}