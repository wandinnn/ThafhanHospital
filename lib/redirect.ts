/** Only allow same-origin relative paths to prevent open redirects. */
export function safeNextPath(raw: string | null | undefined, fallback = '/dashboard') {
  if (!raw) return fallback
  const path = raw.trim()
  if (!path.startsWith('/')) return fallback
  if (path.startsWith('//')) return fallback
  if (path.includes('://')) return fallback
  return path
}

export function loginHref(next?: string) {
  if (!next) return '/login'
  return `/login?next=${encodeURIComponent(next)}`
}

export function registerHref(next?: string) {
  if (!next) return '/register'
  return `/register?next=${encodeURIComponent(next)}`
}
