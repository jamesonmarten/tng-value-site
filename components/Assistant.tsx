'use client'

import { useEffect, useRef, useState } from 'react'

type Turn = { role: 'user' | 'assistant'; content: string }

// "Ask us" chat button. Rendered only when the admin switch is on.
export function Assistant({ greeting }: { greeting: string }) {
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' })
  }, [turns, busy])
  useEffect(() => {
    if (open) input.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function send(e?: React.FormEvent) {
    e?.preventDefault()
    const q = text.trim().slice(0, 500)
    if (!q || busy) return
    const next: Turn[] = [...turns, { role: 'user', content: q }]
    setTurns(next)
    setText('')
    setBusy(true)
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = (await res.json()) as { reply?: string; error?: string }
      setTurns([...next, { role: 'assistant', content: data.reply || data.error || 'Sorry, something went wrong.' }])
    } catch {
      setTurns([...next, { role: 'assistant', content: 'Sorry, the assistant could not be reached. Please call the office.' }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`assistant${open ? ' is-open' : ''}`}>
      {open && (
        <section className="assistant-panel" role="dialog" aria-label="Ask The Nicholson Group">
          <header>
            <strong>Ask us</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              ×
            </button>
          </header>
          <div className="assistant-log" ref={log} aria-live="polite">
            <p className="bubble bot">{greeting}</p>
            {turns.map((t, i) => (
              <p key={i} className={`bubble ${t.role === 'user' ? 'me' : 'bot'}`}>
                {t.content}
              </p>
            ))}
            {busy && <p className="bubble bot typing">Thinking…</p>}
          </div>
          <form onSubmit={send}>
            <textarea
              ref={input}
              value={text}
              maxLength={500}
              rows={2}
              placeholder="Type your question"
              aria-label="Your question"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) send(e)
              }}
            />
            <button className="btn btn-primary" type="submit" disabled={busy || !text.trim()}>
              Send
            </button>
          </form>
          <small>Automated answers from this website. Not an appraisal or advice. Please don&apos;t share confidential details.</small>
        </section>
      )}
      <button type="button" className="assistant-fab" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? 'Close' : 'Ask us'}
      </button>
    </div>
  )
}
