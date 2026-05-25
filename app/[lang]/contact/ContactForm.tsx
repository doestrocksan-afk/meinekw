'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ContactForm({ lang }: { lang: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !email || !message) return
    setState('sending')
    setTimeout(() => setState('sent'), 1500)
  }

  if (state === 'sent') {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'var(--accent)', marginBottom: 12 }}>Nachricht gesendet!</h2>
        <p style={{ color: 'var(--muted)', fontSize: 15 }}>Vielen Dank. Wir melden uns innerhalb von 48 Stunden.</p>
        <Link href="/de" style={{ display: 'inline-block', marginTop: 24 }} className="quick-link">← Zur KW</Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        { label: 'IHR NAME', val: name, set: setName, type: 'text', ph: 'Ihr Name' },
        { label: 'E-MAIL', val: email, set: setEmail, type: 'email', ph: 'Ihre E-Mail-Adresse' },
      ].map(f => (
        <div key={f.label}>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--font-mono)', letterSpacing: 1 }}>{f.label}</label>
          <input required type={f.type} value={f.val} onChange={e => f.set(e.target.value)}
            className="search-input" style={{ width: '100%' }} placeholder={f.ph} />
        </div>
      ))}
      <div>
        <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--font-mono)', letterSpacing: 1 }}>NACHRICHT</label>
        <textarea required value={message} onChange={e => setMessage(e.target.value)}
          className="search-input" rows={5} style={{ width: '100%', resize: 'vertical', fontFamily: 'var(--font-sans)' }}
          placeholder="Ihre Nachricht..." />
      </div>
      <button type="submit" className="search-btn" disabled={state === 'sending'}
        style={{ alignSelf: 'flex-start', padding: '12px 28px', fontSize: 14 }}>
        {state === 'sending' ? 'Wird gesendet...' : 'Nachricht senden'}
      </button>
    </form>
  )
}
