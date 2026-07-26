import type { Metadata } from 'next';
import './globals.css';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://eaglewatchsecurity.co.zw'),
  title: 'Eagle Watch Security Services | Protecting People. Securing Tomorrow.',
  description:
    'Eagle Watch Security Services provides licensed manned guarding, armed and unarmed security, CCTV, access control, alarms, electric fencing, and investigations in Harare, Zimbabwe.',
  keywords: ['security services harare', 'manned guarding zimbabwe', 'cctv harare', 'access control harare'],
  openGraph: {
    title: 'Eagle Watch Security Services',
    description:
      'Licensed security solutions for commercial, industrial, residential and public sector clients in Zimbabwe.',
    url: 'https://eaglewatchsecurity.co.zw',
    siteName: 'Eagle Watch Security Services',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Eagle Watch Security Services' }],
    locale: 'en_ZW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eagle Watch Security Services',
    description: 'Licensed security services in Harare, Zimbabwe.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: 'https://eaglewatchsecurity.co.zw',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
