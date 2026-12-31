import type { Metadata } from 'next';
import { Header } from '@/components/nav';
import { Motion } from '@/components/motion';
import { Footer } from '@/components/ui';
import { email, socials, url } from '@/content/site';
import { AppShell } from '@/components/app-shell';
import './globals.css';
import './pages.css';
import './studio.css';
import './cinema.css';
export const viewport = { themeColor: '#ffffff' };
export const metadata: Metadata = {
  icons: { icon: '/btb-192.png?v=3', shortcut: '/favicon.ico', apple: '/btb-192.png' },
  appleWebApp: { capable: true, title: 'Behind the Build', statusBarStyle: 'default' },
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
  metadataBase: new URL(url),
  title: {
    template: '%s | Behind the Build',
    default: 'Behind the Build | Creative studio in Hyderabad',
  },
  description:
    'Video, design and marketing for founders and technology companies. Based in Hyderabad, India.',
  twitter: { card: 'summary_large_image' },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/instrument.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/manrope.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <Motion />
        <main id="main">{children}</main>
        <Footer />
        <AppShell />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Behind the Build',
              url,
              email,
              logo: url + '/logo.png',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Hyderabad',
                addressCountry: 'IN',
              },
              sameAs: socials.map((s) => s[1]),
            }),
          }}
        />
      </body>
    </html>
  );
}
