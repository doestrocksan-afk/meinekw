import Link from 'next/link'

export default function Nav({ lang }: { lang: string }) {
  return (
    <nav className="nav">
      <Link href="/de" className="nav-logo">
        MeineKW.de
      </Link>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link href="/de/calendario/2026" className="nav-lang">Kalender</Link>
        <Link href="/de/festivos/deutschland/2026" className="nav-lang">Feiertage</Link>
        <Link href="/de/about" className="nav-lang">Über uns</Link>
      </div>
    </nav>
  )
}
