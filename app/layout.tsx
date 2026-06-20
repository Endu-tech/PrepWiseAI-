import type { Metadata } from 'next';
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'PrepWise AI — Study Scheduler',
  description:
    'A dashboard that turns a subject, a list of topics, and an exam date into a day-by-day study schedule.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-sans text-text antialiased min-h-screen flex flex-col bg-void">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="pill-divider">
          <div className="mx-auto max-w-5xl px-6 py-6 font-mono text-[11px] uppercase tracking-wider text-subtext/70">
            PrepWise AI — endex build
          </div>
        </footer>
      </body>
    </html>
  );
}
