import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Aryamman Ojha — Developer & Robotics Competitor',
  description:
    'Student developer at DPS RK Puram. Building AI-powered tools and winning robotics competitions. Creator of studyledger.in.',
  openGraph: {
    title: 'Aryamman Ojha',
    description: 'Developer & Robotics Competitor',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
