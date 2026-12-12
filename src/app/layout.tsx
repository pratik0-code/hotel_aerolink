import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Hotel Aerolink Kathmandu — Nepalese Architectural Sanctuary',
  description:
    'Hotel Aerolink is a quiet Nepalese luxury sanctuary steps from Tribhuvan International Terminal in Kathmandu. Crafted in limestone, Himalayan oak, and acoustic calm.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
