import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RouteLoadingIndicator from '@/components/RouteLoadingIndicator';
import ImageErrorFallback from '@/components/ImageErrorFallback';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://zarin-real-estate.com'),
  title: {
    default: 'Zarin Real Estate',
    template: '%s | Zarin Real Estate'
  },
  description: 'The home you are dreaming of is waiting for you.',
  icons: {
    icon: '/zarin-logo.png',
    shortcut: '/zarin-logo.png',
    apple: '/zarin-logo.png',
  },
  openGraph: {
    images: ['/zarin-logo.png'],
  },
  twitter: {
    images: ['/zarin-logo.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <RouteLoadingIndicator />
        <ImageErrorFallback />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
