'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sendSuccess, setSendSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    
    // Redirect to WhatsApp
    const waMsg = `Halo Zona Ban Semarang, saya *${name}* ingin berkonsultasi:\n\n${message}`;
    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(waMsg)}`;
    window.open(waUrl, '_blank');
    
    setSendSuccess(true);
    setName('');
    setMessage('');
    setTimeout(() => setSendSuccess(false), 3000);
  };

  return (
    <div className="bg-brand-light min-h-screen py-16">
      <div className="max-w-[1000px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Contact Us</span>
          <h1 className="font-heading font-bold text-4xl text-brand-primary">Get In Touch</h1>
          <p className="text-xs text-brand-secondary font-semibold max-w-sm mx-auto">Butuh bantuan konsultasi ukuran ban motor? Hubungi tim admin cs kami secara cepat.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT: Business Info & Map Mockup */}
          <div className="flex flex-col gap-8">
            <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
              <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-primary">Our Workshop Address</h2>
              
              <div className="flex flex-col gap-4 text-xs text-brand-secondary">
                <div className="flex items-start gap-3">
                  <MapPin className="text-brand-accent-dark flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="font-bold text-brand-primary block mb-1">Semarang Hub</span>
                    <span>Jl. Jenderal Sudirman No. 123, Cabean, Semarang Barat, Semarang, 50141</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="text-brand-accent-dark" size={16} />
                  <span>+62 24 1234 567</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-brand-accent-dark" size={16} />
                  <span>info@zonabansemarang.com</span>
                </div>

                <div className="flex items-start gap-3 border-t border-black/5 pt-4 mt-2">
                  <Clock className="text-brand-accent-dark mt-0.5" size={16} />
                  <div>
                    <span className="font-bold text-brand-primary block mb-1">Operational Hours</span>
                    <span>Senin - Sabtu: 08:00 - 17:00 WIB</span><br />
                    <span>Minggu: 09:00 - 15:00 WIB</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mockup */}
            <div className="relative w-full h-64 bg-white border border-black/5 rounded-[28px] overflow-hidden shadow-premium flex items-center justify-center p-4">
              {/* Using a nice map image mockup from unsplash */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" alt="Map Location" className="w-full h-full object-cover rounded-2xl opacity-80" />
              <div className="absolute bg-white/95 px-4 py-2.5 rounded-xl border shadow-premium text-[10px] font-bold text-brand-primary uppercase tracking-wider flex items-center gap-2">
                📍 Zona Ban Semarang Location Hub
              </div>
            </div>
          </div>

          {/* RIGHT: Contact / Consultations Form */}
          <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
            <div>
              <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-primary mb-1">Send a Message</h2>
              <p className="text-[10px] text-brand-secondary font-semibold">Tanyakan ketersediaan ban motor soft-compound atau velg custom langsung ke customer service.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">Your Name</label>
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
                <label className="text-[10px] font-bold text-brand-secondary uppercase">Message / Consultation Details</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Apakah ban Maxxis Victra S98 ukuran 140/70-14 ready stock untuk Aerox?"
                  className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary resize-none"
                />
              </div>

              <button
                type="submit"
                className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 flex items-center justify-center gap-2 shadow-premium"
              >
                <MessageSquare size={14} /> Send to WhatsApp CS
              </button>
              
              {sendSuccess && (
                <span className="text-[10px] text-brand-success font-semibold text-center mt-1">Message redirected to WhatsApp API!</span>
              )}
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
