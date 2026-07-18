import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MessageSquare } from 'lucide-react';

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Push content down below fixed sticky header */}
      <main className="flex-grow pt-[90px]">
        {children}
      </main>
      
      {/* Floating Action WhatsApp Button */}
      <a 
        href="https://wa.me/6281234567890?text=Halo%20Zona%20Ban%20Semarang,%20saya%20tertarik%20dengan%20produk%20dan%20layanan%20ban%20motor%20Anda"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-premium hover:scale-105 transition-all duration-300 group flex items-center gap-2"
        aria-label="Chat via WhatsApp"
      >
        <MessageSquare size={20} className="fill-white text-transparent" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          WhatsApp Chat
        </span>
      </a>
      
      <Footer />
    </div>
  );
}
