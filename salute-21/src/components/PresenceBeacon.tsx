import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { startPresenceHeartbeat } from '../lib/presence'

export function PresenceBeacon() {
  const { pathname } = useLocation()

  useEffect(() => startPresenceHeartbeat(() => pathname), [pathname])

  return null
}
