import Link from 'next/link'

export default function Footer({ lang, year }: { lang: string; year: number }) {
  return (
    <footer className="footer">
      <div>© {year} MeineKW.de</div>
      <div className="footer-links" style={{ display: 'flex', gap: 16 }}>
        <Link href="/de/calendario/2026">Kalender 2026</Link>
        <Link href="/de/festivos/deutschland/2026">Feiertage</Link>
        <Link href="/de/privacy">Datenschutz</Link>
        <Link href="/de/about">Über uns</Link>
        <Link href="/de/contact">Kontakt</Link>
      </div>
    </footer>
  )
}
