import type { Metadata } from 'next';
import { Lora } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const lora = Lora({ subsets: ['latin'], variable: '--font-country' });

export const metadata: Metadata = {
  title: 'UrbanBliss | Premium Home Rentals',
  description: 'Find your perfect home away from home with UrbanBliss. Curated premium homes with stunning designs and top-notch amenities.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={lora.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
