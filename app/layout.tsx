import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Football Predictions & Odds Tracker',
  description: 'Track football predictions, match odds, and build winning accumulators with data-driven insights',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
