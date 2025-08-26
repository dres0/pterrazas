import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Terrazas - Tu Espacio Perfecto',
  description: 'Descubre las mejores terrazas y espacios al aire libre para tu hogar o negocio',
  keywords: 'terrazas, espacios exteriores, diseño, construcción, hogar',
  authors: [{ name: 'Terrazas Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
