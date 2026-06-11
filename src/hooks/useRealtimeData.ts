import { useEffect, useRef, useCallback } from 'react'

interface UseRealtimeDataOptions {
  interval?: number
  enabled?: boolean
  onUpdate?: () => void
}

export function useRealtimeData({
  interval = 30000,
  enabled = true,
  onUpdate,
}: UseRealtimeDataOptions = {}) {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      onUpdate?.()
    }, interval)
  }, [interval, onUpdate])

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (enabled) {
      start()
    }
    return stop
  }, [enabled, start, stop])

  return { start, stop }
}
