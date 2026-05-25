import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SearchBox from '@/components/SearchBox'
import HolidayList from '@/components/HolidayList'
import MiniCal from '@/components/MiniCal'
import { SchemaHomePage } from '@/components/Schema'
import { LANGS, LangCode, LANG_CODES } from '@/lib/i18n'
import { getISOWeek, getWeekRange, getWeeksInYear, getDayOfYear } from '@/lib/weeks'
import { toLocalISODate } from '@/lib/dateUtils'
import { getSpecialDates } from '@/lib/weeks'

const BASE_URL = 'https://meinekw.de'
export const dynamic = 'force-dynamic'
export const revalidate = 0

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ pais?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!LANG_CODES.includes(lang as LangCode)) return {}
  const now = new Date()
  const { week, year } = getISOWeek(now)
  const { start, end } = getWeekRange(week, year)
  const rangeStr = `${start.getDate()}. ${['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][start.getMonth()]} – ${end.getDate()}. ${['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][end.getMonth()]} ${year}`
  const ogUrl = `${BASE_URL}/og?week=${week}&year=${year}&label=Aktuelle%20KW&range=${encodeURIComponent(rangeStr)}&type=week`
  return {
    title: `KW ${week} — Aktuelle Kalenderwoche ${year} | MeineKW.de`,
    description: `Aktuelle Kalenderwoche: KW ${week} ${year}, ${rangeStr}. Feiertage für Deutschland, Österreich und Schweiz.`,
    alternates: {
      canonical: `${BASE_URL}/de`,
      languages: { 'de': `${BASE_URL}/de`, 'de-AT': `${BASE_URL}/de?pais=AT`, 'de-CH': `${BASE_URL}/de?pais=CH` }
    },
    openGraph: {
      title: `KW ${week}, ${year} — MeineKW.de`,
      description: rangeStr,
      url: `${BASE_URL}/de`,
      siteName: 'MeineKW.de',
      images: [{ url: ogUrl, width: 1200, height: 630 }],
      locale: 'de_DE',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', images: [ogUrl] },
  }
}

export default async function LangHome({ params, searchParams }: Props) {
  const { lang } = await params
  const { pais } = await searchParams
  if (!LANG_CODES.includes(lang as LangCode)) notFound()
  const L = LANGS["de"]

  const now = new Date()
  const today = toLocalISODate(now)
  const { week, year } = getISOWeek(now)
  const { start, end } = getWeekRange(week, year)
  const totalWeeks = getWeeksInYear(year)
  const dayOfYear = getDayOfYear(start)
  const daysLeft = 365 - getDayOfYear(end)
  const startStr = toLocalISODate(start)
  const endStr = toLocalISODate(end)
  const rangeStr = `${L.days[(start.getDay() + 6) % 7]} ${start.getDate()}. ${L.months[start.getMonth()]} – ${L.days[(end.getDay() + 6) % 7]} ${end.getDate()}. ${L.months[end.getMonth()]}`
  const validCountry = L.countries.find(c => c.code === pais)?.code ?? 'DE'
  const pageUrl = `/de`

  // Next special dates
  const specials = getSpecialDates(year)
  const upcomingSpecials = [
    { name: 'Ostern', date: specials.easter },
    { name: 'Karneval', date: specials.carnival },
    { name: 'Christi Himmelfahrt', date: specials.ascension },
    { name: 'Pfingsten', date: specials.pentecost },
    { name: 'Weihnachten', date: new Date(year, 11, 25) },
  ].filter(s => s.date >= now).slice(0, 3)

  // FAQ content
  const faqs = [
    {
      q: `Welche Kalenderwoche haben wir ${year}?`,
      a: `Wir befinden uns aktuell in der Kalenderwoche ${week} des Jahres ${year}. Die KW ${week} geht von ${start.getDate()}. ${L.months[start.getMonth()]} bis ${end.getDate()}. ${L.months[end.getMonth()]} ${year}.`
    },
    {
      q: 'Wie wird die Kalenderwoche berechnet?',
      a: 'Die Kalenderwoche wird nach dem ISO-8601-Standard berechnet. Die erste Kalenderwoche des Jahres ist die Woche, die den ersten Donnerstag des Jahres enthält. Wochen beginnen immer am Montag.'
    },
    {
      q: `Wie viele Kalenderwochen hat das Jahr ${year}?`,
      a: `Das Jahr ${year} hat ${totalWeeks} Kalenderwochen.`
    },
    {
      q: 'Was ist der Unterschied zwischen KW und Kalenderwoche?',
      a: 'KW ist die Abkürzung für Kalenderwoche. Beide Begriffe bedeuten dasselbe – die Nummerierung der Wochen im Jahr nach ISO 8601.'
    },
  ]

  return (
    <>
      <SchemaHomePage lang="de" />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })}} />
      <Nav lang="de" />
      <main>
        <div className="hero">
          <p className="hero-label">Aktuelle Kalenderwoche</p>
          <h1 className="hero-number">{week}</h1>
          <div className="hero-divider" />
          <h2 className="hero-range">{rangeStr}</h2>
          <p className="hero-year">{year}</p>
        </div>

        <SearchBox lang="de" currentYear={year} />

        <div className="page-content">
          <section className="card">
            <h2 className="card-label">Feiertage diese Woche</h2>
            <HolidayList lang="de" weekStart={startStr} weekEnd={endStr} year={year} activeCountry={validCountry} pageUrl={pageUrl} isCurrentWeek={true} />
          </section>

          <section className="card">
            <MiniCal lang="de" week={week} year={year} today={today} countryCode={validCountry} />
          </section>

          <section className="card">
            <h2 className="card-label">KW {week} im Überblick</h2>
            <div className="facts-grid">
              <div className="fact"><div className="fact-value">{week}</div><div className="fact-label">von {totalWeeks} Wochen</div></div>
              <div className="fact"><div className="fact-value">{Math.round(week / totalWeeks * 100)}%</div><div className="fact-label">des Jahres vergangen</div></div>
              <div className="fact"><div className="fact-value">{dayOfYear}</div><div className="fact-label">Tag des Jahres</div></div>
              <div className="fact"><div className="fact-value">{Math.max(0, daysLeft)}</div><div className="fact-label">verbleibende Tage</div></div>
            </div>
          </section>

          {/* Upcoming special dates */}
          {upcomingSpecials.length > 0 && (
            <section className="card">
              <h2 className="card-label">Nächste Feiertage {year}</h2>
              <div className="holiday-list">
                {upcomingSpecials.map(s => {
                  const { week: w, year: y } = getISOWeek(s.date)
                  return (
                    <div key={s.name} className="holiday-item" style={{ borderBottom: '1px solid var(--border)', padding: '10px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span className="holiday-date">{s.date.getDate()}. {L.monthsShort[s.date.getMonth()]}</span>
                      <span className="holiday-name" style={{ flex: 1 }}>{s.name}</span>
                      <Link href={`/de/${y}/${w}`} style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>KW {w}</Link>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          <section className="card">
            <h2 className="card-label">Kalenderwochen durchsuchen</h2>
            <div className="quick-links">
              {Array.from({ length: 10 }, (_, i) => week - 3 + i).filter(w => w >= 1 && w <= totalWeeks).map(w => (
                <Link key={w} href={`/de/${year}/${w}`} className={`quick-link ${w === week ? 'current' : ''}`}>
                  KW {w}
                </Link>
              ))}
              <Link href={`/de/calendario/${year}`} className="quick-link">Kalender {year} →</Link>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="card">
            <h2 className="card-label">Häufige Fragen zur Kalenderwoche</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {faqs.map((faq, i) => (
                <details key={i} style={{ borderBottom: '1px solid var(--border)', padding: '12px 0' }}>
                  <summary style={{ listStyle: 'none', cursor: 'pointer', fontWeight: 500, color: 'var(--text)', fontSize: 14 }}>
                    {faq.q}
                    <span style={{ float: 'right', color: 'var(--muted)' }}>▾</span>
                  </summary>
                  <p style={{ marginTop: 10, color: 'var(--muted)', fontSize: 13, lineHeight: 1.7 }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer lang="de" year={year} />
    </>
  )
}
