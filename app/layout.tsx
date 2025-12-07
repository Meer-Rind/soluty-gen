import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import Navbar from "@/components/Navbar";      // ✅ ADD NAVBAR
import Footer from "@/components/Footer";      // ✅ ADD FOOTER
import ChatBotWidget from '@/components/ChatBotWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SolutyGen - AI Bots & Agents Platform | Deploy in Minutes',
  description:
    'Get instant access to 100+ AI bots for sales, support, marketing & operations. Deploy powerful AI agents in 2 minutes. Start free - no coding required.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        {/* 🔥 Global Navbar appears on EVERY page */}
        <Navbar />

        {/* 🔥 Page content */}
        <main className="pt-20">
          {children}
        </main>

        {/* 🔥 Global Footer appears on EVERY page */}
        <Footer />

        {/* 🔥 Global Chatbot Widget */}
        <ChatBotWidget />
      </body>
    </html>
  );
}
