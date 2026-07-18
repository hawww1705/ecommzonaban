'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp, Product } from '@/context/AppContext';
import { Search, Heart, ShoppingBag, SlidersHorizontal, ArrowUpDown, RefreshCw, Star, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ShopPageContent() {
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  const searchParams = useSearchParams();

  // URL-driven defaults
  const paramCategory = searchParams.get('category');
  const paramBrand = searchParams.get('brand');

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(paramCategory || 'all');
  const [selectedBrand, setSelectedBrand] = useState(paramBrand || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [priceSort, setPriceSort] = useState('featured');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Derived filter options
  const brandsList = Array.from(new Set(products.map(p => p.brand)));
  const sizesList = Array.from(new Set(products.map(p => p.size)));

  // Reset category state if URL param changes
  useEffect(() => {
    if (paramCategory) setSelectedCategory(paramCategory);
  }, [paramCategory]);

  useEffect(() => {
    if (paramBrand) setSelectedBrand(paramBrand);
  }, [paramBrand]);

  // Reset Filters Helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('');
    setSelectedSize('');
    setPriceSort('featured');
  };

  // 1. FILTERING LOGIC
  const filteredProducts = products.filter(prod => {
    const query = searchQuery.toLowerCase().trim();
    
    // Category match
    const categoryMatch = selectedCategory === 'all' || prod.category === selectedCategory;
    
    // Brand match
    const brandMatch = !selectedBrand || prod.brand === selectedBrand;
    
    // Size match
    const sizeMatch = !selectedSize || prod.size === selectedSize;
    
    // Search match (name, brand, size, description)
    const searchMatch = !query || 
      prod.name.toLowerCase().includes(query) ||
      prod.brand.toLowerCase().includes(query) ||
      prod.sizeText.toLowerCase().includes(query) ||
      prod.compatibility.toLowerCase().includes(query);

    return categoryMatch && brandMatch && sizeMatch && searchMatch;
  });

  // 2. SORTING LOGIC
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = a.price * (1 - a.discount / 100);
    const bPrice = b.price * (1 - b.discount / 100);

    if (priceSort === 'price-asc') return aPrice - bPrice;
    if (priceSort === 'price-desc') return bPrice - aPrice;
    if (priceSort === 'rating') return b.rating - a.rating;
    if (priceSort === 'discount') return b.discount - a.discount;
    if (priceSort === 'reviews') return b.numReviews - a.numReviews;
    return 0; // Default featured order
  });

  return (
    <div className="bg-brand-light min-h-screen py-10">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Page Header */}
        <div className="flex flex-col gap-2 mb-10">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Zona Ban Semarang Catalog</span>
          <h1 className="font-heading font-bold text-3xl text-brand-primary">Shop Tires & Wheels</h1>
        </div>

        {/* Catalog Control Bar */}
        <div className="bg-white border border-black/5 rounded-[22px] shadow-premium p-4 flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Live Search input */}
          <div className="relative w-full md:max-w-md">
            <input
              type="text"
              placeholder="Search tire model, size, compatibility..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-light border-0 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary"
            />
            <Search size={14} className="absolute left-3.5 top-3.5 text-brand-secondary" />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            
            {/* Sorting Select */}
            <div className="flex items-center gap-2 border border-black/5 bg-brand-light rounded-xl px-3 py-2 text-xs font-semibold text-brand-primary">
              <ArrowUpDown size={14} className="text-brand-secondary" />
              <select 
                value={priceSort} 
                onChange={(e) => setPriceSort(e.target.value)}
                className="bg-transparent border-0 outline-none cursor-pointer focus:ring-0 text-[11px]"
              >
                <option value="featured">Featured Options</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>

            {/* Mobile filter Toggle */}
            <button 
              onClick={() => setShowFiltersMobile(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-brand-accent-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider lg:hidden"
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* DESKTOP FILTER PANEL */}
          <aside className="hidden lg:flex flex-col gap-6 bg-white border border-black/5 p-6 rounded-[24px] shadow-premium h-fit">
            <div className="flex items-center justify-between border-b border-black/5 pb-4">
              <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Filters</span>
              <button 
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-brand-secondary uppercase hover:text-brand-primary flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={10} /> Reset
              </button>
            </div>

            {/* Category selection */}
            <div>
              <span className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Tire Categories</span>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'all', name: 'All Products' },
                  { id: 'matic', name: 'Matic Scooter' },
                  { id: 'sport', name: 'Sport Tires' },
                  { id: 'underbone', name: 'Bebek Underbone' },
                  { id: 'trail', name: 'Adventure / Trail' },
                  { id: 'wheels', name: 'Wheels & Rims' },
                  { id: 'accessories', name: 'Accessories' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat.id 
                        ? 'bg-brand-accent-dark text-white shadow-sm'
                        : 'hover:bg-brand-light text-brand-secondary'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand selection */}
            <div className="border-t border-black/5 pt-4">
              <label htmlFor="select-brand" className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Brand</label>
              <select
                id="select-brand"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-brand-light border border-black/5 rounded-xl px-3 py-2.5 text-xs text-brand-primary font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary"
              >
                <option value="">All Brands</option>
                {brandsList.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Wheel rim size filter */}
            <div className="border-t border-black/5 pt-4">
              <label htmlFor="select-rim-size" className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Wheel Size</label>
              <select
                id="select-rim-size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full bg-brand-light border border-black/5 rounded-xl px-3 py-2.5 text-xs text-brand-primary font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary"
              >
                <option value="">All Sizes</option>
                {sizesList.map(size => (
                  <option key={size} value={size}>{size} Rim</option>
                ))}
              </select>
            </div>
          </aside>

          {/* PRODUCTS GRID */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="popLayout">
              {sortedProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {sortedProducts.map((prod) => {
                    const hasDiscount = prod.discount > 0;
                    const discPrice = prod.price * (1 - prod.discount / 100);
                    const inWishlist = wishlist.includes(prod.id);

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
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
                        <Link href={`/product/${prod.id}`} className="relative w-full h-44 bg-brand-light rounded-2xl overflow-hidden flex items-center justify-center p-4">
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
                          
                          <div className="flex items-center gap-1.5 mt-1">
                            <div className="flex text-brand-accent-dark text-[10px]">★★★★★</div>
                            <span className="text-[9px] font-bold text-brand-secondary">({prod.numReviews})</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            <span className="text-[9px] bg-brand-light px-2 py-0.5 rounded text-brand-secondary font-bold uppercase">
                              {prod.sizeText}
                            </span>
                            <span className="text-[9px] bg-brand-light px-2 py-0.5 rounded text-brand-secondary font-bold uppercase">
                              {prod.isTubeless ? 'TUBELESS' : 'TUBE TYPE'}
                            </span>
                          </div>

                          <div className="flex items-start gap-1 mt-3 text-[10px] text-brand-secondary font-medium">
                            <Info size={11} className="mt-0.5 text-brand-primary flex-shrink-0" />
                            <span className="line-clamp-1">{prod.compatibility}</span>
                          </div>

                          {/* Price & Add to Cart */}
                          <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-light">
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
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white border border-black/5 rounded-[24px] shadow-premium p-12 text-center flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center text-brand-secondary">
                    <SlidersHorizontal size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-primary">No Products Match Filters</h3>
                  <p className="text-xs text-brand-secondary max-w-sm">We couldn&apos;t find any motorcycle tires or rims matching your exact selection. Try clearing or resetting some parameters.</p>
                  <button 
                    onClick={handleResetFilters}
                    className="px-6 py-3 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-primary hover:text-brand-accent-dark transition-colors"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MOBILE FILTERS SIDE DRAWER MODAL */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            onClick={() => setShowFiltersMobile(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          ></div>
          
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="relative w-80 bg-white h-full shadow-premium p-6 flex flex-col gap-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-black/5 pb-4">
              <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Filters</span>
              <button 
                onClick={() => {
                  handleResetFilters();
                  setShowFiltersMobile(false);
                }}
                className="text-[10px] font-bold text-brand-secondary uppercase hover:text-brand-primary flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={10} /> Reset
              </button>
            </div>

            {/* Category selection */}
            <div>
              <span className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Tire Categories</span>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'all', name: 'All Products' },
                  { id: 'matic', name: 'Matic Scooter' },
                  { id: 'sport', name: 'Sport Tires' },
                  { id: 'underbone', name: 'Bebek Underbone' },
                  { id: 'trail', name: 'Adventure / Trail' },
                  { id: 'wheels', name: 'Wheels & Rims' },
                  { id: 'accessories', name: 'Accessories' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowFiltersMobile(false);
                    }}
                    className={`w-full text-left py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat.id 
                        ? 'bg-brand-accent-dark text-white shadow-sm'
                        : 'hover:bg-brand-light text-brand-secondary'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand selection */}
            <div className="border-t border-black/5 pt-4">
              <label htmlFor="mobile-select-brand" className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Brand</label>
              <select
                id="mobile-select-brand"
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value);
                  setShowFiltersMobile(false);
                }}
                className="w-full bg-brand-light border border-black/5 rounded-xl px-3 py-2.5 text-xs text-brand-primary font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary"
              >
                <option value="">All Brands</option>
                {brandsList.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Wheel rim size filter */}
            <div className="border-t border-black/5 pt-4">
              <label htmlFor="mobile-select-rim-size" className="font-heading font-bold text-[10px] uppercase tracking-wider text-brand-primary block mb-3">Wheel Size</label>
              <select
                id="mobile-select-rim-size"
                value={selectedSize}
                onChange={(e) => {
                  setSelectedSize(e.target.value);
                  setShowFiltersMobile(false);
                }}
                className="w-full bg-brand-light border border-black/5 rounded-xl px-3 py-2.5 text-xs text-brand-primary font-medium focus:outline-none"
              >
                <option value="">All Sizes</option>
                {sizesList.map(size => (
                  <option key={size} value={size}>{size} Rim</option>
                ))}
              </select>
            </div>

            <button 
              onClick={() => setShowFiltersMobile(false)}
              className="mt-auto py-3 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center shadow-premium"
            >
              Apply Filters
            </button>
          </motion.div>
        </div>
      )}

    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-xs text-brand-secondary">Loading Catalog...</div>}>
      <ShopPageContent />
    </Suspense>
  );
}
