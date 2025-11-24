import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portfólió | Márkó',
  description: 'Weboldal készítés és AI chatbot megoldások vállalkozóknak',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hu">
      <body className="antialiased">{children}</body>
    </html>
  )
}

