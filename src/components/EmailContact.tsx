import { useEffect, useRef, useState } from 'react'

export function EmailContact({ email }: { email: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    timer.current = setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <div className="email-contact">
      <div className="flex flex-wrap items-center gap-3">
        <a href={`mailto:${email}`} className="text-link break-all text-lg font-semibold">{email}</a>
        <button type="button" className="button copy-email font-mono text-xs transition-opacity" onClick={() => { void copyEmail() }}>Copy Email</button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 min-h-6 text-sm text-muted">
        {status === 'copied' ? 'Copied!' : status === 'error' ? 'Could not copy. Select the email address to copy it manually.' : ''}
      </p>
    </div>
  )
}