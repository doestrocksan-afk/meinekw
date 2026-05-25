import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MeineKW.de — Aktuelle Kalenderwoche',
  description: 'Welche Kalenderwoche haben wir? Aktuelle KW mit Feiertagen für Deutschland, Österreich und Schweiz.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
