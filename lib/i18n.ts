// MeineKW.de — German only

export type LangCode = 'de'

export type CountryConfig = {
  code: string
  name: string
  slug: string
}

export type LangConfig = {
  label: string
  name: string
  hreflang: string
  countries: CountryConfig[]
  months: string[]
  monthsShort: string[]
  days: string[]
  daysShort: string[]
  t: {
    currentWeek: string
    week: string
    weekOf: string
    calendar: string
    holidays: string
    holidaysThisWeek: string
    noHolidays: string
    browseWeeks: string
    weekAtAGlance: string
    weekOf52: string
    yearDone: string
    dayOfYear: string
    daysRemaining: string
    searchPlaceholder: string
    searchHint: string
    calendarYear: string
    holidaysIn: string
    metaWeek: (week: number, year: number, start: string, end: string) => string
    metaHome: string
  }
}

export const LANGS: Record<LangCode, LangConfig> = {
  de: {
    label: 'DE',
    name: 'Deutsch',
    hreflang: 'de',
    countries: [
      { code: 'DE', name: 'Deutschland', slug: 'deutschland' },
      { code: 'AT', name: 'Österreich', slug: 'oesterreich' },
      { code: 'CH', name: 'Schweiz', slug: 'schweiz' },
      { code: 'LI', name: 'Liechtenstein', slug: 'liechtenstein' },
    ],
    months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
    monthsShort: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
    days: ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],
    daysShort: ['Mo','Di','Mi','Do','Fr','Sa','So'],
    t: {
      currentWeek: 'Aktuelle Kalenderwoche',
      week: 'KW',
      weekOf: 'Woche vom',
      calendar: 'Kalender',
      holidays: 'Feiertage',
      holidaysThisWeek: 'Feiertage diese Woche',
      noHolidays: 'Keine Feiertage diese Woche',
      browseWeeks: 'Kalenderwochen durchsuchen',
      weekAtAGlance: 'Diese Woche im Überblick',
      weekOf52: 'von 52 Wochen',
      yearDone: 'des Jahres vergangen',
      dayOfYear: 'Tag des Jahres',
      daysRemaining: 'verbleibende Tage',
      searchPlaceholder: 'z.B. KW 25, 15. Juni 2026...',
      searchHint: 'Kalenderwoche oder Datum eingeben',
      calendarYear: 'Kalender',
      holidaysIn: 'Feiertage in',
      metaWeek: (w, y, s, e) => `Kalenderwoche ${w} ${y} beginnt am ${s} und endet am ${e}.`,
      metaHome: 'Welche Kalenderwoche haben wir? Aktuelle KW schnell nachschlagen – mit Feiertagen für Deutschland, Österreich und Schweiz.',
    }
  }
}

export const LANG_CODES: LangCode[] = ['de']
