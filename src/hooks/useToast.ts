import { useState, useCallback, useRef } from 'react'
import type { Toast, ToastType } from '../lib/types'
import { TOAST_DURATIONS } from '../lib/constants'

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())

  const showToast = useCallback((type: ToastType, message: string, duration?: number) => {
    const id = crypto.randomUUID()
    const ms = duration ?? TOAST_DURATIONS[type] ?? 3000

    const toast: Toast = { id, type, message, duration: ms }
    setToasts(prev => [...prev, toast])

    const timer = setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
      timersRef.current.delete(id)
    }, ms)

    timersRef.current.set(id, timer)
    return id
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }
  }, [])

  return { toasts, showToast, dismissToast }
}
