'use client';

import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GALLERY_ITEMS = [
  { id: 'g1', category: 'workshop', image: 'https://images.unsplash.com/photo-1558981852-416158090291?auto=format&fit=crop&w=600&q=80', title: 'Pemasangan Ban Menggunakan Tyre Changer Hidrolik' },
  { id: 'g2', category: 'products', image: 'https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=600&q=80', title: 'Pajangan Ban Matic Dunlop & Pirelli Ready Stock' },
  { id: 'g3', category: 'customers', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80', title: 'Fitting Custom Velg Rossi di Vespa Primavera Customer' },
  { id: 'g4', category: 'before-after', image: 'https://images.unsplash.com/photo-1471440671318-55ddd017b26f?auto=format&fit=crop&w=600&q=80', title: 'Balancing Roda Depan & Belakang Presisi Gram' },
  { id: 'g5', category: 'workshop', image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80', title: 'Kuras Udara Bias & Pengisian Nitrogen Murni 99%' },
  { id: 'g6', category: 'products', image: 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=600&q=80', title: 'Velg Racing RCB SP522 Gold Ring 17 untuk Ninja 150R' }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = filter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="bg-brand-light min-h-screen py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Our Gallery</span>
          <h1 className="font-heading font-bold text-4xl text-brand-primary">Workshop Gallery</h1>
          <p className="text-xs text-brand-secondary font-semibold max-w-md mx-auto">Dokumentasi hasil pengerjaan tim mekanik dan display stock ban/velg premium kami.</p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', name: 'All Photos' },
            { id: 'workshop', name: 'Workshop Work' },
            { id: 'products', name: 'Stock Display' },
            { id: 'customers', name: 'Fitted Bikes' },
            { id: 'before-after', name: 'Wheel Balancing' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                filter === tab.id 
                  ? 'bg-brand-accent-dark text-white shadow-sm'
                  : 'bg-white border border-black/5 text-brand-secondary hover:bg-brand-light'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="relative bg-white border border-black/5 rounded-[24px] overflow-hidden shadow-premium group cursor-pointer aspect-video"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest block mb-1">{item.category}</span>
                  <h3 className="font-heading font-bold text-xs text-white line-clamp-2 leading-relaxed">{item.title}</h3>
                  <Eye className="text-white/80 mt-3" size={16} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* LIGHTBOX MODAL MODAL */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6">
            
            {/* Close Button */}
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            {/* Navigation buttons */}
            <button 
              onClick={handlePrev}
              className="absolute left-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button 
              onClick={handleNext}
              className="absolute right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Center Image Content */}
            <div className="max-w-4xl max-h-[80vh] flex flex-col items-center gap-4">
              <img 
                src={filteredItems[lightboxIndex].image} 
                alt={filteredItems[lightboxIndex].title} 
                className="max-w-full max-h-[70vh] object-contain rounded-2xl" 
              />
              <div className="text-center text-white">
                <span className="text-[9px] font-bold text-brand-accent uppercase tracking-widest block">{filteredItems[lightboxIndex].category}</span>
                <p className="text-xs font-semibold mt-1 text-white/90">{filteredItems[lightboxIndex].title}</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
