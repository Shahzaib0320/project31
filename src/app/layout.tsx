// src/app/layout.tsx
import './globals.css';
import type { ReactNode } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  title: 'ProBlog',
  description: 'Professional blog built with Next.js 15, TypeScript & Tailwind CSS',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-white text-gray-900 font-sans">
        {/* ✅ Header at Top */}
        <Navbar />

        {/* ✅ Main Content grows to push footer down */}
        <main className="flex-1 container mx-auto px-4 py-10">{children}</main>

        {/* ✅ Footer at Bottom */}
        <Footer />
      </body>
    </html>
  );
}
