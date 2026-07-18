'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const FAQS = [
  {
    category: 'shipping',
    question: 'Apakah Zona Ban Semarang melayani pengiriman ke luar kota?',
    answer: 'Ya. Kami bekerja sama dengan kurir JNE, J&T, dan SiCepat untuk mengirimkan ban motor dan velg ke seluruh wilayah Indonesia. Biaya ongkir akan dihitung otomatis saat checkout.'
  },
  {
    category: 'warranty',
    question: 'Bagaimana ketentuan garansi ban yang dibeli?',
    answer: 'Seluruh ban motor yang kami jual dilindungi garansi cacat produksi pabrik selama 30 hari. Jika ban mengalami kembung atau benjol sebelum digunakan, Anda dapat mengajukan klaim penukaran baru secara gratis.'
  },
  {
    category: 'installation',
    question: 'Apakah pemasangan ban di bengkel dikenakan biaya?',
    answer: 'Gratis! Setiap pembelian ban motor di website kami mendapatkan fasilitas bongkar pasang ban gratis di bengkel fisik Zona Ban Semarang menggunakan mesin tyre changer otomatis.'
  },
  {
    category: 'authenticity',
    question: 'Apakah seluruh ban yang dijual dijamin keasliannya?',
    answer: 'Ya. Kami adalah dealer resmi terdaftar untuk brand Michelin, Pirelli, Maxxis, FDR, dan IRC. Kami menjamin keaslian produk 100% dan garansi uang kembali jika terbukti tiruan.'
  },
  {
    category: 'payments',
    question: 'Metode pembayaran apa saja yang didukung?',
    answer: 'Kami menerima pembayaran instan via QRIS (GoPay, OVO, Dana, LinkAja), Virtual Account Transfer (BCA, Mandiri, BNI, BRI), serta kartu kredit Visa dan Mastercard.'
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-brand-light min-h-screen py-16">
      <div className="max-w-[700px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">FAQ Accordion</span>
          <h1 className="font-heading font-bold text-4xl text-brand-primary">Frequently Asked Questions</h1>
          <p className="text-xs text-brand-secondary font-semibold max-w-sm mx-auto">Jawaban singkat seputar pengiriman, garansi produk, metode pembayaran, dan pemasangan ban.</p>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white border border-black/5 rounded-[22px] shadow-premium overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 font-heading font-bold text-xs uppercase tracking-wider text-brand-primary focus:outline-none"
                >
                  <span className="flex items-center gap-2">
                    {faq.category === 'shipping' && <Truck size={14} className="text-brand-secondary" />}
                    {faq.category === 'warranty' && <ShieldCheck size={14} className="text-brand-secondary" />}
                    {faq.category === 'installation' && <HelpCircle size={14} className="text-brand-secondary" />}
                    {faq.question}
                  </span>
                  <ChevronDown size={16} className={`text-brand-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-6 text-xs text-brand-secondary leading-relaxed font-semibold border-t border-black/5 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
