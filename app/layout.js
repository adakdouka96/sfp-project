import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'SFP – ServiceFlix Partner | Hausmeisterservice, Reinigung, Renovierung & mehr in Braunschweig',
  description: 'SFP – ServiceFlix Partner: Ihr zuverlässiger Dienstleister in Braunschweig & ganz Niedersachsen. Hausmeisterservice, Reinigung, Garten, Umzug, Renovierung, Innenausbau und mehr. Alles aus einer Hand.',
  keywords: 'SFP, ServiceFlix Partner, Hausmeisterservice, Reinigung, Gartenarbeiten, Reparaturen, Umzug, Renovierung, Innenausbau, Braunschweig, Wolfsburg, Hannover, Salzgitter, Niedersachsen, Facility Management',
  openGraph: {
    title: 'SFP – ServiceFlix Partner | Ihr Dienstleister in Braunschweig',
    description: 'Professioneller Service in ganz Niedersachsen – alles aus einer Hand. Schnell, zuverlässig und fair.',
    type: 'website',
    locale: 'de_DE',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className="antialiased bg-white text-neutral-900">
        {children}
        <Toaster theme="light" position="top-right" richColors />
      </body>
    </html>
  )
}
