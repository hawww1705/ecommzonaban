'use client';

import React from 'react';
import { Award, ShieldCheck, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const TIMELINE = [
  { year: '2011', title: 'Awal Pendirian', desc: 'Zona Ban didirikan sebagai toko ban motor kecil di Semarang Barat, melayani ganti ban manual.' },
  { year: '2016', title: 'Upgrade Mesin Otomatis', desc: 'Mulai menggunakan tyre changer otomatis hidrolik untuk menjaga kestabilan velg motor pelanggan.' },
  { year: '2020', title: 'Ekspansi Produk Premium', desc: 'Menjadi dealer resmi terpercaya ban-ban impor premium seperti Michelin, Pirelli, dan Maxxis.' },
  { year: '2026', title: 'Sistem Full-Stack Booking', desc: 'Meluncurkan platform booking online digital untuk mempermudah antrean pemasangan ban di bengkel.' }
];

export default function AboutPage() {
  return (
    <div className="bg-brand-light min-h-screen py-16">
      <div className="max-w-[800px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">About Us</span>
          <h1 className="font-heading font-bold text-4xl text-brand-primary">Our Company Profile</h1>
          <p className="text-xs text-brand-secondary font-semibold max-w-md mx-auto">Mengenal lebih dekat Zona Ban Semarang sebagai partner berkendara andalan Anda sejak tahun 2011.</p>
        </div>

        {/* Story details */}
        <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[32px] shadow-premium mb-12 flex flex-col gap-6 text-xs text-brand-secondary leading-relaxed font-medium">
          <p>
            <strong>Zona Ban Semarang</strong> didirikan dengan satu misi sederhana: memberikan keamanan berkendara terbaik bagi pengendara sepeda motor melalui penyediaan ban berkualitas tinggi. Sebagai salah satu komponen paling vital pada sepeda motor yang bersentuhan langsung dengan aspal, ban membutuhkan penanganan dan pemilihan yang presisi.
          </p>
          <p>
            Seiring perkembangan teknologi sepeda motor mulai dari bebek (underbone), skuter matic (Vario, NMAX, Aerox) hingga motor sport berkekuatan silinder tinggi (Ninja 250, CBR, R25), kami terus meningkatkan keahlian mekanik dan melengkapi bengkel kami dengan alat-alat modern penyeimbang roda (wheel balancing) dan pengisi nitrogen murni.
          </p>
        </div>

        {/* Core Values grid */}
        <div className="grid grid-cols-2 gap-6 mb-16">
          <div className="bg-white border border-black/5 p-5 rounded-[22px] shadow-premium flex gap-3 items-start">
            <Award className="text-brand-accent-dark mt-1 flex-shrink-0" size={18} />
            <div>
              <h3 className="font-heading font-bold text-xs text-brand-primary uppercase tracking-wider mb-1">Product Quality</h3>
              <p className="text-[10px] text-brand-secondary">Hanya menjual ban original bersertifikasi SNI dari distributor resmi.</p>
            </div>
          </div>
          <div className="bg-white border border-black/5 p-5 rounded-[22px] shadow-premium flex gap-3 items-start">
            <ShieldCheck className="text-brand-accent-dark mt-1 flex-shrink-0" size={18} />
            <div>
              <h3 className="font-heading font-bold text-xs text-brand-primary uppercase tracking-wider mb-1">Guaranteed Service</h3>
              <p className="text-[10px] text-brand-secondary">Garansi pemasangan bebas lecet di velg menggunakan mesin pelindung karet khusus.</p>
            </div>
          </div>
        </div>

        {/* Company Timeline */}
        <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[32px] shadow-premium">
          <h2 className="font-heading font-bold text-lg text-brand-primary mb-8 border-b border-black/5 pb-4">Our History Journey</h2>
          
          <div className="flex flex-col gap-8 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-black/5">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="relative flex flex-col gap-1 text-xs">
                {/* Timeline Dot */}
                <span className="absolute -left-[28px] top-1 w-3.5 h-3.5 rounded-full bg-brand-accent border-2 border-white ring-2 ring-brand-accent-dark/10"></span>
                <span className="font-heading font-black text-sm text-brand-primary">{item.year} — {item.title}</span>
                <p className="text-[10px] text-brand-secondary leading-relaxed font-semibold">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
