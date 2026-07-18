'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Send, MapPin, Phone, Mail, Clock, ShieldCheck, HelpCircle, Truck, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-white border-t border-black/5 pt-20">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        
        {/* Brand Information */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-12 h-10">
              <Image 
                src="/logo.png" 
                alt="Logo Zona Ban" 
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <span className="font-heading font-bold text-lg tracking-wider text-brand-primary">
              ZONA BAN
            </span>
          </Link>
          <p className="text-xs text-brand-secondary leading-relaxed">
            Dealer Resmi Ban Motor & Velg Motor Terpercaya di Semarang. Menyediakan produk original bergaransi dan layanan fitting presisi menggunakan peralatan modern.
          </p>
          <div className="flex flex-col gap-3 text-xs text-brand-primary">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-brand-accent-dark" />
              <span>100% Genuine Brands Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={14} className="text-brand-accent-dark" />
              <span>Fast Shipping Across Indonesia</span>
            </div>
          </div>
        </div>

        {/* Categories & Products */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-6">Categories</h4>
          <ul className="flex flex-col gap-3 text-xs font-semibold text-brand-secondary">
            <li>
              <Link href="/shop?category=matic" className="hover:text-brand-primary transition-colors">Matic (Scooter) Tires</Link>
            </li>
            <li>
              <Link href="/shop?category=sport" className="hover:text-brand-primary transition-colors">Sport Radial Tires</Link>
            </li>
            <li>
              <Link href="/shop?category=underbone" className="hover:text-brand-primary transition-colors">Underbone (Bebek) Tires</Link>
            </li>
            <li>
              <Link href="/shop?category=trail" className="hover:text-brand-primary transition-colors">Adventure & Off-road Tires</Link>
            </li>
            <li>
              <Link href="/shop?category=wheels" className="hover:text-brand-primary transition-colors">Custom Alloy & Spoke Rims</Link>
            </li>
            <li>
              <Link href="/shop?category=accessories" className="hover:text-brand-primary transition-colors">Katup Pentil & Anti-Leak Fluids</Link>
            </li>
          </ul>
        </div>

        {/* Customer Services */}
        <div>
          <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-6">Services & FAQ</h4>
          <ul className="flex flex-col gap-3 text-xs font-semibold text-brand-secondary">
            <li>
              <Link href="/services" className="hover:text-brand-primary transition-colors flex items-center gap-1.5">
                <Clock size={12} /> Booking Installation
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-primary transition-colors flex items-center gap-1.5">
                <HelpCircle size={12} /> Tyre Size Advisory
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-brand-primary transition-colors flex items-center gap-1.5">
                <FileText size={12} /> Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-brand-primary transition-colors flex items-center gap-1.5">
                <FileText size={12} /> Claim Warranties
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-brand-primary transition-colors flex items-center gap-1.5">
                <FileText size={12} /> Return Policies
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-4">Contact Info</h4>
            <div className="flex flex-col gap-2.5 text-xs text-brand-secondary">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="flex-shrink-0 mt-0.5" />
                <span>Jl. Jenderal Sudirman No. 123, Semarang, 50141</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+62241234567" className="hover:text-brand-primary">+62 24 1234 567</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <a href="mailto:info@zonabansemarang.com" className="hover:text-brand-primary">info@zonabansemarang.com</a>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-3">Newsletter</h4>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-brand-light border border-black/5 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary"
                required
              />
              <button
                type="submit"
                className="p-2 bg-brand-accent-dark text-white rounded-xl hover:bg-brand-primary hover:text-brand-accent transition-colors"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </form>
            {subscribed && (
              <span className="text-[10px] text-brand-success font-semibold mt-1 block">Subscribed successfully!</span>
            )}
          </div>
        </div>

      </div>

      <div className="border-t border-black/5 py-8 bg-brand-light">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-brand-secondary font-medium">
            &copy; 2026 Zona Ban Semarang. All Rights Reserved.
          </p>
          <span className="text-[10px] text-brand-secondary/40 font-heading tracking-wider select-none">
            BenchCode&trade;
          </span>
          <p className="text-[11px] text-brand-secondary font-medium">
            Designed for Premium Motorcycle Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};
