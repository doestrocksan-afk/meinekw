import { notFound } from 'next/navigation'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { LANG_CODES } from '@/lib/i18n'

type Props = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return LANG_CODES.map(lang => ({ lang }))
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params
  if (!LANG_CODES.includes(lang as any)) notFound()
  const year = new Date().getFullYear()

  return (
    <>
      <Nav lang={lang} />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 5vw, 42px)', color: 'var(--accent)', marginBottom: 24 }}>
          Über MeineKW.de
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
          MeineKW.de ist ein kostenloses Tool, um die aktuelle Kalenderwoche schnell nachzuschlagen.
          Wir zeigen die KW nach ISO 8601 — Wochen beginnen am Montag, und die erste Woche des Jahres
          ist die, die den ersten Donnerstag enthält.
        </p>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
          Feiertage werden für Deutschland, Österreich, Schweiz und Liechtenstein angezeigt.
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/de/contact" className="quick-link">Kontakt</Link>
          <Link href="/de/privacy" className="quick-link">Datenschutz</Link>
          <Link href="/de" className="quick-link">← Zur KW</Link>
        </div>
      </main>
      <Footer lang={lang} year={year} />
    </>
  )
}
