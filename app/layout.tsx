import type { Metadata } from 'next';
import { Raleway, Inter, Bodoni_Moda } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

const raleway = Raleway({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif-display',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});

export const viewport = {
  themeColor: '#FAF8F5',
  width: 'device-width',
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: 'Aarnik Living | Premium Handcrafted Custom Solid Wood Furniture India',
  description:
    'Aarnik Living is a luxury solid wood furniture brand offering premium beds, custom sofas, and dining sets handcrafted by master artisans in Sikar. Custom design your furniture online.',
  keywords: [
    'custom furniture online',
    'premium furniture India',
    'solid wood furniture',
    'custom sofa India',
    'custom dining table',
    'luxury beds online',
    'Sikar wooden furniture',
  ],
  authors: [{ name: 'Aarnik Living' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raleway.variable} ${inter.variable} ${bodoniModa.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
