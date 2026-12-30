import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from '@/lib/site';

const bodyFont = Inter({
  variable: '--font-body',
  subsets: ['latin', 'vietnamese'],
});

const values = JetBrains_Mono({
  variable: '--font-values',
  subsets: ['latin', 'vietnamese'],
});

const headings = Source_Sans_3({ variable: '--font-heading', subsets: ['latin', 'vietnamese'] });

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  metadataBase: new URL(getSiteUrl()),
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${values.variable} ${headings.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.getItem('ess:theme')==='dark')}catch{}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
