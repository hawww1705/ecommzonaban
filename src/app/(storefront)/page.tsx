'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { ArrowRight, Star, ShoppingBag, Heart, CheckCircle2, ChevronRight, Award, Compass, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Category Icons & Data
const CATEGORIES = [
  { id: 'matic', name: 'Matic Tires', image: 'https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=300&q=80', count: '14+ Products' },
  { id: 'sport', name: 'Sport Tires', image: 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=300&q=80', count: '8+ Products' },
  { id: 'underbone', name: 'Bebek Tires', image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=300&q=80', count: '6+ Products' },
  { id: 'trail', name: 'Adventure / Off-Road', image: 'https://images.unsplash.com/photo-1558981852-416158090291?auto=format&fit=crop&w=300&q=80', count: '10+ Products' },
  { id: 'wheels', name: 'Custom Wheels', image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=300&q=80', count: '12+ Rims' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1605978129546-04c28f76e267?auto=format&fit=crop&w=300&q=80', count: '15+ items' }
];

const BRANDS = [
  'Michelin', 'Bridgestone', 'Pirelli', 'IRC', 'FDR', 'Aspira', 'Maxxis', 'Zeneos', 'Corsa', 'Federal', 'Dunlop'
];

export default function HomePage() {
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  
  // Get 4 featured products for display
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden py-12">
        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-10 lg:opacity-100 flex items-center justify-end">
          <div className="relative w-full lg:w-[110%] h-[100%] rounded-l-[40px] overflow-hidden bg-brand-light">
            <Image
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
              alt="Premium Motorcycle"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent lg:from-transparent"></div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-light rounded-full text-[11px] font-bold text-brand-primary uppercase tracking-widest w-fit">
              <Award size={12} className="text-brand-accent-dark" /> SPEC-A SPECIALIST
            </span>
            <h1 className="font-heading font-bold text-5xl md:text-6xl text-brand-primary leading-[1.05] tracking-tight">
              Premium Motorcycle <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary">Tires & Wheels</span>
            </h1>
            <p className="text-sm md:text-base text-brand-secondary max-w-lg leading-relaxed font-medium">
              Discover genuine motorcycle tires from trusted brands with competitive prices, professional consultation, and fast delivery across Indonesia.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Link 
                href="/shop" 
                className="px-8 py-4 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-brand-primary hover:text-brand-accent transition-all duration-300 shadow-premium flex items-center gap-2 group"
              >
                Shop Now
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/shop?focus=brands" 
                className="px-8 py-4 border border-black/10 text-brand-primary text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-brand-light transition-all duration-300"
              >
                Browse Brands
              </Link>
            </div>

            {/* Stats brief */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-black/5 mt-4 max-w-md">
              <div>
                <span className="font-heading font-bold text-2xl text-brand-primary">15+</span>
                <span className="text-[10px] text-brand-secondary uppercase tracking-wider block mt-1 font-semibold">Years Exp</span>
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-brand-primary">50K+</span>
                <span className="text-[10px] text-brand-secondary uppercase tracking-wider block mt-1 font-semibold">Tires Fitted</span>
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-brand-primary">12K+</span>
                <span className="text-[10px] text-brand-secondary uppercase tracking-wider block mt-1 font-semibold">Happy Riders</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. BRANDS SLIDER */}
      <section className="bg-brand-light py-10 border-y border-black/5 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 mb-4">
          <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest block text-center">Authorized Dealership Store</span>
        </div>
        <div className="flex w-full">
          <div className="flex animate-infinite-scroll gap-20">
            {/* Render double brands for infinite loop scrolling */}
            {[...BRANDS, ...BRANDS].map((brand, idx) => (
              <span 
                key={idx} 
                className="font-heading text-xl font-bold tracking-widest uppercase text-brand-secondary/40 hover:text-brand-primary transition-colors cursor-default select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED CATEGORIES */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-widest bg-brand-light px-3 py-1 rounded-full">Explore Catalog</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-brand-primary">Shop by Ride Category</h2>
          <p className="text-xs text-brand-secondary font-medium max-w-md">Find the perfect rubber compound matching your specific road terrain and motorcycle configuration.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300 }}
              key={cat.id}
            >
              <Link 
                href={`/shop?category=${cat.id}`}
                className="flex flex-col items-center p-4 bg-white border border-black/5 rounded-[22px] shadow-premium hover:shadow-premium-hover transition-all group"
              >
                <div className="relative w-20 h-20 bg-brand-light rounded-2xl overflow-hidden mb-4 shadow-sm">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="80px"
                    style={{ objectFit: 'cover' }}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-heading font-bold text-xs text-brand-primary text-center truncate w-full">{cat.name}</h3>
                <span className="text-[9px] text-brand-secondary font-semibold mt-1">{cat.count}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-24 bg-brand-light border-y border-black/5">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-bold text-brand-primary uppercase tracking-widest bg-white border border-black/5 w-fit px-3 py-1 rounded-full">New Arrivals</span>
              <h2 className="font-heading font-bold text-3xl text-brand-primary">Hot Products this Week</h2>
            </div>
            <Link 
              href="/shop" 
              className="font-heading text-xs font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1.5 hover:text-brand-secondary transition-colors"
            >
              Explore Shop <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod) => {
              const hasDiscount = prod.discount > 0;
              const discPrice = prod.price * (1 - prod.discount / 100);
              const inWishlist = wishlist.includes(prod.id);

              return (
                <div 
                  key={prod.id} 
                  className="bg-white border border-black/5 rounded-[24px] shadow-premium hover:shadow-premium-hover transition-all duration-300 p-5 flex flex-col group relative"
                >
                  {/* Discount Tag */}
                  {hasDiscount && (
                    <span className="absolute top-4 left-4 bg-brand-error text-white font-heading font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full z-10">
                      -{prod.discount}% Off
                    </span>
                  )}

                  {/* Wishlist toggle */}
                  <button 
                    onClick={() => toggleWishlist(prod.id)}
                    className="absolute top-4 right-4 p-2 bg-white/80 border border-black/5 hover:bg-white rounded-full z-10 transition-colors"
                    aria-label="Add to Wishlist"
                  >
                    <Heart size={14} className={inWishlist ? "fill-brand-error text-brand-error" : "text-brand-primary"} />
                  </button>

                  {/* Product Image */}
                  <Link href={`/product/${prod.id}`} className="relative w-full h-48 bg-brand-light rounded-2xl overflow-hidden flex items-center justify-center p-4">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" 
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex flex-col mt-4 flex-grow">
                    <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest">{prod.brand}</span>
                    <h3 className="font-heading font-bold text-sm text-brand-primary mt-1 line-clamp-1">
                      <Link href={`/product/${prod.id}`} className="hover:text-brand-secondary transition-colors">
                        {prod.name}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex text-brand-accent-dark text-[10px]">★★★★★</div>
                      <span className="text-[9px] font-bold text-brand-secondary">({prod.numReviews})</span>
                    </div>

                    <span className="text-[10px] bg-brand-light px-2.5 py-0.5 rounded text-brand-secondary font-semibold w-fit mt-3">
                      {prod.sizeText}
                    </span>

                    {/* Price and Add to Cart */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-black/5">
                      <div className="flex flex-col">
                        {hasDiscount ? (
                          <>
                            <span className="text-[10px] text-brand-secondary line-through">Rp {prod.price.toLocaleString()}</span>
                            <span className="text-sm font-bold text-brand-primary">Rp {discPrice.toLocaleString()}</span>
                          </>
                        ) : (
                          <span className="text-sm font-bold text-brand-primary">Rp {prod.price.toLocaleString()}</span>
                        )}
                      </div>
                      <button
                        onClick={() => addToCart(prod)}
                        className="p-2.5 bg-brand-accent-dark text-white rounded-xl hover:bg-brand-primary hover:text-brand-accent-dark transition-all shadow-sm"
                        aria-label="Add to Cart"
                      >
                        <ShoppingBag size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BENEFITS */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex gap-4 items-start">
            <div className="p-4 bg-brand-light rounded-[22px] text-brand-primary">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-brand-primary uppercase tracking-wider mb-2">100% Original Products</h3>
              <p className="text-xs text-brand-secondary leading-relaxed">Zona Ban Semarang menjamin seluruh produk ban motor (Maxxis, Pirelli, Michelin, FDR, IRC) 100% original dari pabrikan resmi.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-4 bg-brand-light rounded-[22px] text-brand-primary">
              <Compass size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-brand-primary uppercase tracking-wider mb-2">Professional Installation</h3>
              <p className="text-xs text-brand-secondary leading-relaxed">Pemasangan ban ditangani oleh teknisi bersertifikasi menggunakan mesin hidrolik otomatis khusus untuk roda sepeda motor.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-4 bg-brand-light rounded-[22px] text-brand-primary">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-brand-primary uppercase tracking-wider mb-2">Claim Guarantee</h3>
              <p className="text-xs text-brand-secondary leading-relaxed">Garansi penukaran produk jika ditemukan cacat produksi atau ketidaksesuaian ukuran saat pemasangan di bengkel kami.</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
