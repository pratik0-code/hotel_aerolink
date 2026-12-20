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
  title: 'Hotel Aerolink Kathmandu — Airport Hotel & Restro, Cafe & Bar',
  description:
    'Hotel Aerolink is a comfortable hotel steps from Tribhuvan International Airport in Kathmandu, featuring 12 rooms across 5 floors and an all-day Restro, Cafe & Bar.',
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
