import type { Metadata, Viewport } from 'next';
import { Syne, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { UIProvider } from '@/context/UIContext';
import { LenisProvider } from '@/components/LenisProvider';
import { NoiseOverlay } from '@/components/NoiseOverlay';
import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { BriefingModal } from '@/components/BriefingModal';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VANTA 365 — Digital Dominance 365 Days a Year',
  description:
    'Futuristic, high-performance 365 marketing agency specializing in Commercial Filmmaking, Paid Traffic & Scale, Technical SEO & AI Search (GEO), Branding/WebGL Experiences, and MarTech/CRO.',
  keywords: [
    'VANTA 365',
    '365 marketing agency',
    'commercial filmmaking',
    'paid traffic agency',
    'technical SEO',
    'GEO AI search optimization',
    'WebGL agency',
    'CRO and MarTech',
  ],
  openGraph: {
    title: 'VANTA 365 — Digital Dominance 365 Days a Year',
    description:
      'High-velocity 365 growth agency uniting 8K filmmaking, algorithmic paid traffic, SEO & GEO, spatial WebGL flagships, and continuous CRO.',
    type: 'website',
    locale: 'en_US',
    siteName: 'VANTA 365',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VANTA 365 — Digital Dominance 365 Days a Year',
    description:
      '8K Filmmaking • Paid Traffic • Technical SEO & GEO • Spatial WebGL • MarTech & CRO.',
  },
};

export const viewport: Viewport = {
  themeColor: '#050507',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#050507] font-sans text-[#F5F5F7] antialiased selection:bg-[#CCFF00] selection:text-[#050507]">
        <UIProvider>
          <LenisProvider>
            <NoiseOverlay />
            <CustomCursor />
            <Preloader />
            <Navbar />
            {children}
            <BriefingModal />
          </LenisProvider>
        </UIProvider>
      </body>
    </html>
  );
}
