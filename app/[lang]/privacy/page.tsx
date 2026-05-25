import { notFound } from 'next/navigation'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { LANG_CODES } from '@/lib/i18n'

type Props = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return LANG_CODES.map(lang => ({ lang }))
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params
  if (!LANG_CODES.includes(lang as any)) notFound()
  const year = new Date().getFullYear()

  return (
    <>
      <Nav lang={lang} />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 5vw, 42px)', color: 'var(--accent)', marginBottom: 24 }}>
          Datenschutzerklärung
        </h1>
        <div style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.9, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p>Stand: Januar 2025</p>
          <section>
            <h2 style={{ color: 'var(--text)', fontSize: 16, marginBottom: 8 }}>1. Datenerhebung</h2>
            <p>MeineKW.de erhebt keine personenbezogenen Daten. Es ist keine Registrierung oder Anmeldung erforderlich.</p>
          </section>
          <section>
            <h2 style={{ color: 'var(--text)', fontSize: 16, marginBottom: 8 }}>2. Cookies und Analyse</h2>
            <p>Wir verwenden Google Analytics zur anonymen Analyse des Datenverkehrs. Außerdem zeigen wir Werbung über Google AdSense an, die Cookies zur Bereitstellung relevanter Anzeigen verwenden kann.</p>
          </section>
          <section>
            <h2 style={{ color: 'var(--text)', fontSize: 16, marginBottom: 8 }}>3. Feiertage-Daten</h2>
            <p>Feiertagsdaten werden von Nager.Date (date.nager.at) bereitgestellt. Es werden keine personenbezogenen Daten übermittelt.</p>
          </section>
          <section>
            <h2 style={{ color: 'var(--text)', fontSize: 16, marginBottom: 8 }}>4. Google AdSense</h2>
            <p>Wir nutzen Google AdSense zur Anzeigenschaltung. Sie können personalisierte Werbung unter <a href="https://www.google.com/settings/ads" style={{ color: 'var(--accent)' }} target="_blank" rel="noopener noreferrer">Google Anzeigeneinstellungen</a> deaktivieren.</p>
          </section>
        </div>
        <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
          <Link href="/de/contact" className="quick-link">Kontakt</Link>
          <Link href="/de" className="quick-link">← Zur KW</Link>
        </div>
      </main>
      <Footer lang={lang} year={year} />
    </>
  )
}
