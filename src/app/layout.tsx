import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Background3D from '@/components/Background3D';

import { NextAuthProvider } from '@/components/Providers';

export const metadata: Metadata = {
  title: 'NoteTube AI - Premium YouTube Summarizer',
  description: 'AI-powered YouTube video summarizer and smart notes saver platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans min-h-screen text-foreground antialiased bg-black">
        <NextAuthProvider>
          <Background3D />
          <Navbar />
          <main className="relative pt-28 pb-16 px-4 max-w-7xl mx-auto z-10 hidden-scrollbar">
            {children}
          </main>
        </NextAuthProvider>
      </body>
    </html>
  );
}
