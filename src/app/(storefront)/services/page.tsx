'use client';

import React, { useState } from 'react';
import { Calendar, Clock, ShieldAlert, Sparkles, MessageSquare, Wrench, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const SERVICES_LIST = [
  { id: 'fit', title: 'Tire Installation (Fitting)', desc: 'Pemasangan ban menggunakan mesin hidrolik otomatis pelindung velg. Bebas lecet dan presisi tinggi.', icon: Wrench },
  { id: 'bal', title: 'Wheel Balancing', desc: 'Penyeimbangan bobot putar velg & ban menggunakan wheel balancer khusus roda motor matic / sport.', icon: Zap },
  { id: 'nitro', title: 'Nitrogen Gas Filling', desc: 'Kuras ban & isi nitrogen murni 99%. Suhu ban lebih dingin, karet awet, dan tekanan lebih stabil.', icon: Sparkles },
  { id: 'adv', title: 'Fitting Consultation', desc: 'Advis ukuran lebar velg tapak lebar, kecocokan dual-purpose ban adventure, atau soft-compound balap.', icon: Shield }
];

export default function ServicesPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState('Tire Installation (Fitting)');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !vehicle || !date) return;
    
    // Generate custom WhatsApp message
    const waMsg = `Halo Zona Ban Semarang, saya ingin booking layanan:
- *Nama*: ${name}
- *No. HP*: ${phone}
- *Motor*: ${vehicle}
- *Layanan*: ${service}
- *Jadwal*: ${date} pukul ${time} WIB

Mohon konfirmasi ketersediaan slot antrean mekanik. Terima kasih!`;
    
    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(waMsg)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="bg-brand-light min-h-screen py-16">
      <div className="max-w-[1000px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Our Services</span>
          <h1 className="font-heading font-bold text-4xl text-brand-primary">Workshop Services</h1>
          <p className="text-xs text-brand-secondary font-semibold max-w-md mx-auto">Layanan perawatan ban & roda motor profesional dengan peralatan modern dan teknisi handal.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* LEFT: Services lists */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {SERVICES_LIST.map((srv, idx) => (
              <div 
                key={srv.id}
                className="bg-white border border-black/5 p-6 rounded-[24px] shadow-premium flex gap-4 items-start"
              >
                <div className="p-3 bg-brand-light text-brand-primary rounded-xl flex-shrink-0">
                  <srv.icon size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-brand-primary uppercase tracking-wider mb-2">{srv.title}</h3>
                  <p className="text-xs text-brand-secondary leading-relaxed font-semibold">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Booking Forms */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6 h-fit sticky top-28">
              <div>
                <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-primary mb-1">Booking Installation</h2>
                <p className="text-[10px] text-brand-secondary font-semibold">Hindari antrean panjang di bengkel dengan memesan slot mekanik terlebih dahulu.</p>
              </div>

              <form onSubmit={handleBooking} className="flex flex-col gap-4 text-xs">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Hizkia Ariel"
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 085123456789"
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Tipe Sepeda Motor</label>
                  <input
                    type="text"
                    required
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="e.g. Yamaha NMAX 155"
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Pilih Layanan</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="px-4 py-3 bg-brand-light border border-black/5 rounded-xl text-xs font-semibold focus:outline-none"
                  >
                    <option value="Tire Installation (Fitting)">Pasang Ban Baru (Fitting)</option>
                    <option value="Wheel Balancing Only">Penyeimbangan Roda (Balancing)</option>
                    <option value="Nitrogen Refill / Flush">Kuras & Isi Nitrogen</option>
                    <option value="Consultation & Measurements">Konsultasi Velg / Tapak Lebar</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Pilih Tanggal</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Jam Kedatangan</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="px-4 py-3 bg-brand-light border border-black/5 rounded-xl text-xs font-semibold focus:outline-none"
                    >
                      <option value="09:00">09:00 WIB</option>
                      <option value="10:00">10:00 WIB</option>
                      <option value="11:00">11:00 WIB</option>
                      <option value="13:00">13:00 WIB</option>
                      <option value="14:00">14:00 WIB</option>
                      <option value="15:00">15:00 WIB</option>
                      <option value="16:00">16:00 WIB</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 flex items-center justify-center gap-2 shadow-premium"
                >
                  <MessageSquare size={14} /> Send Booking via WhatsApp
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
