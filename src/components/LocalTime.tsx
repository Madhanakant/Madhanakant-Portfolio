import { useEffect, useState } from 'react'

export function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="flex items-center gap-3 text-sm text-muted">
      <span aria-hidden="true" className="live-dot" />
      Local time in Coimbatore: <time className="tabular-nums text-white">{now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })}</time>
    </p>
  )
}
