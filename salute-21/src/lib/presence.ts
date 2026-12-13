const VISITOR_KEY = 'salute21-visitor'
const HEARTBEAT_MS = 15_000

export type LivePresence = {
  live: number
  windowMs: number
  pages: { path: string; count: number }[]
  updatedAt: string
}

function visitorId() {
  try {
    const existing = localStorage.getItem(VISITOR_KEY)
    if (existing && /^[a-zA-Z0-9-]{16,64}$/.test(existing)) return existing
    const next = crypto.randomUUID()
    localStorage.setItem(VISITOR_KEY, next)
    return next
  } catch {
    return crypto.randomUUID()
  }
}

export function startPresenceHeartbeat(getPath: () => string) {
  const id = visitorId()

  const beat = () => {
    const path = getPath()
    if (path.startsWith('/admin')) return
    void fetch('/api/presence', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, path }),
      keepalive: true,
    }).catch(() => {
      // Live counts are best-effort and must never block the site.
    })
  }

  beat()
  const timer = window.setInterval(beat, HEARTBEAT_MS)
  const onVisible = () => {
    if (document.visibilityState === 'visible') beat()
  }
  document.addEventListener('visibilitychange', onVisible)

  return () => {
    window.clearInterval(timer)
    document.removeEventListener('visibilitychange', onVisible)
  }
}

export async function getLivePresence(adminKey: string): Promise<LivePresence> {
  const res = await fetch('/api/presence', {
    headers: {
      Accept: 'application/json',
      'X-Admin-Key': adminKey,
    },
  })
  const data = (await res.json().catch(() => ({}))) as LivePresence & { error?: string }
  if (!res.ok) {
    throw new Error(data.error || 'Could not load live visitors')
  }
  return {
    live: Number(data.live || 0),
    windowMs: Number(data.windowMs || 45_000),
    pages: Array.isArray(data.pages) ? data.pages : [],
    updatedAt: data.updatedAt || new Date().toISOString(),
  }
}
