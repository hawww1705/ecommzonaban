'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useApp, Product } from '@/context/AppContext';
import { Heart, ShoppingBag, ShieldCheck, Compass, Info, ArrowLeft, Star, ThumbsUp, Calendar, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'compat'>('desc');
  const [helpfulReviews, setHelpfulReviews] = useState<string[]>([]);
  const [simulatedDeliveryDays, setSimulatedDeliveryDays] = useState(2);

  // 1. Fetch product
  useEffect(() => {
    const prod = products.find(p => p.id === productId);
    if (prod) {
      setProduct(prod);
      setActiveImage(prod.image);
      // Simulate delivery days (2 to 4 days for Semarang/Java)
      setSimulatedDeliveryDays(Math.floor(2 + Math.random() * 3));
    }
  }, [productId, products]);

  if (!product) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
        <h2 className="font-heading font-bold text-xl text-brand-primary mb-4">Product Not Found</h2>
        <Link href="/shop" className="px-6 py-3 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const hasDiscount = product.discount > 0;
  const discPrice = product.price * (1 - product.discount / 100);
  const inWishlist = wishlist.includes(product.id);

  // Related products (same category, excluding current product)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Handle helpful review click
  const handleHelpfulClick = (reviewId: string) => {
    if (helpfulReviews.includes(reviewId)) {
      setHelpfulReviews(helpfulReviews.filter(id => id !== reviewId));
    } else {
      setHelpfulReviews([...helpfulReviews, reviewId]);
    }
  };

  // Simulated alternate views (360 / closeup mockup images)
  const alternateImages = [
    product.image,
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80', // tread close up
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80'  // valve/rim setup
  ];

  return (
    <div className="bg-brand-light min-h-screen py-12 pb-24">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Back Link */}
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary mb-8 transition-colors"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </Link>

        {/* Product Shell Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white border border-black/5 rounded-[32px] p-6 sm:p-8 shadow-premium mb-12">
          
          {/* LEFT: Image Gallery & 360 viewer */}
          <div className="flex flex-col gap-6">
            <div className="relative w-full h-[320px] sm:h-[450px] bg-brand-light rounded-[24px] overflow-hidden flex items-center justify-center p-6 border border-black/5">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="max-h-full max-w-full object-contain transform hover:scale-105 transition-transform duration-500" 
              />
              {hasDiscount && (
                <span className="absolute top-6 left-6 bg-brand-error text-white font-heading font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full z-10">
                  -{product.discount}% Off
                </span>
              )}
            </div>

            {/* Alternating image previews */}
            <div className="flex gap-4 items-center">
              {alternateImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 bg-brand-light border rounded-xl overflow-hidden p-2 transition-all ${
                    activeImage === img ? 'border-brand-primary scale-95 ring-2 ring-brand-accent/30' : 'border-black/5 hover:border-black/20'
                  }`}
                >
                  <img src={img} alt="Detail preview" className="w-full h-full object-contain" />
                </button>
              ))}
              <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider bg-brand-light px-3 py-1.5 rounded-full border border-black/5 cursor-pointer ml-auto hover:bg-brand-primary hover:text-white transition-colors">
                🔄 360° Interactive Mock
              </span>
            </div>
          </div>

          {/* RIGHT: Product Buy Information */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-light px-3 py-1 rounded-full border border-black/5">
                  {product.brand} Official
                </span>
                
                {/* Wishlist Action */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2.5 rounded-full border transition-all ${
                    inWishlist ? 'bg-brand-error/10 border-brand-error text-brand-error' : 'border-black/5 text-brand-primary bg-brand-light'
                  }`}
                  aria-label="Wishlist Toggle"
                >
                  <Heart size={16} className={inWishlist ? "fill-brand-error" : ""} />
                </button>
              </div>

              <h1 className="font-heading font-bold text-3xl sm:text-4xl text-brand-primary leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-brand-accent-dark">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-brand-accent-dark text-brand-accent-dark" />
                  ))}
                </div>
                <span className="text-xs font-bold text-brand-primary">{product.rating}</span>
                <span className="text-xs text-brand-secondary">({product.numReviews} Verified Reviews)</span>
              </div>

              {/* Price Details */}
              <div className="py-4 border-y border-black/5 mt-2 flex flex-col gap-1">
                {hasDiscount ? (
                  <div className="flex items-end gap-3">
                    <span className="text-2xl font-bold text-brand-primary">Rp {discPrice.toLocaleString()}</span>
                    <span className="text-sm text-brand-secondary line-through mb-1">Rp {product.price.toLocaleString()}</span>
                  </div>
                ) : (
                  <span className="text-2xl font-bold text-brand-primary">Rp {product.price.toLocaleString()}</span>
                )}
                <span className="text-[10px] text-brand-secondary font-semibold">Excludes installation & fitting fee (added during booking if requested).</span>
              </div>

              {/* Selection info */}
              <div className="grid grid-cols-2 gap-4 my-2">
                <div className="bg-brand-light p-3 rounded-2xl border border-black/5">
                  <span className="text-[9px] text-brand-secondary uppercase tracking-wider block font-bold">Compound Tech</span>
                  <span className="text-xs text-brand-primary font-bold mt-1 block">Dual-Compound Silica</span>
                </div>
                <div className="bg-brand-light p-3 rounded-2xl border border-black/5">
                  <span className="text-[9px] text-brand-secondary uppercase tracking-wider block font-bold">Structure Mode</span>
                  <span className="text-xs text-brand-primary font-bold mt-1 block">{product.isTubeless ? 'Tubeless (Tanpa Ban Dalam)' : 'Tube-Type'}</span>
                </div>
              </div>

              {/* Tabs descriptor */}
              <div className="mt-4">
                <div className="flex border-b border-black/5 text-xs font-bold uppercase tracking-wider mb-4 gap-4">
                  <button 
                    onClick={() => setActiveTab('desc')}
                    className={`pb-2 border-b-2 transition-colors ${activeTab === 'desc' ? 'border-brand-accent-dark text-brand-primary' : 'border-transparent text-brand-secondary'}`}
                  >
                    Description
                  </button>
                  <button 
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2 border-b-2 transition-colors ${activeTab === 'specs' ? 'border-brand-accent-dark text-brand-primary' : 'border-transparent text-brand-secondary'}`}
                  >
                    Specifications
                  </button>
                  <button 
                    onClick={() => setActiveTab('compat')}
                    className={`pb-2 border-b-2 transition-colors ${activeTab === 'compat' ? 'border-brand-accent-dark text-brand-primary' : 'border-transparent text-brand-secondary'}`}
                  >
                    Compatibility
                  </button>
                </div>

                <div className="min-h-[100px] text-xs text-brand-secondary leading-relaxed font-medium">
                  {activeTab === 'desc' && (
                    <p>{product.description}</p>
                  )}
                  {activeTab === 'specs' && (
                    <ul className="flex flex-col gap-2">
                      <li>• <strong>Brand:</strong> {product.brand}</li>
                      <li>• <strong>Model Category:</strong> {product.category.toUpperCase()} Tire</li>
                      <li>• <strong>Rim Size:</strong> {product.size}</li>
                      <li>• <strong>Dimensions Tag:</strong> {product.sizeText}</li>
                      <li>• <strong>Tire Type:</strong> {product.isTubeless ? 'Tubeless' : 'Tube Type'}</li>
                    </ul>
                  )}
                  {activeTab === 'compat' && (
                    <div>
                      <p className="mb-2">Compatible directly with standard fittings of the following motorcycles:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.compatibility.split(',').map(motor => (
                          <span key={motor} className="px-2.5 py-1 bg-brand-light rounded-lg text-[10px] font-bold text-brand-primary border border-black/5">
                            🏍️ {motor.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Qty Selector & Action Buttons */}
            <div className="mt-8 pt-6 border-t border-black/5 flex flex-col sm:flex-row gap-4 items-center">
              
              {/* Qty Counter */}
              <div className="flex items-center border border-black/5 bg-brand-light rounded-2xl px-3 py-2 w-full sm:w-auto justify-between gap-4">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 rounded-full bg-white hover:bg-brand-accent transition-colors flex items-center justify-center font-bold text-brand-primary text-sm shadow-sm"
                >
                  -
                </button>
                <span className="font-heading font-black text-xs text-brand-primary w-8 text-center">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="w-8 h-8 rounded-full bg-white hover:bg-brand-accent transition-colors flex items-center justify-center font-bold text-brand-primary text-sm shadow-sm"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => {
                  addToCart(product, qty);
                  router.push('/cart');
                }}
                className="w-full py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all flex items-center justify-center gap-2 shadow-premium"
              >
                <ShoppingBag size={14} /> Add to Cart • Rp {(discPrice * qty).toLocaleString()}
              </button>

            </div>

          </div>
        </div>

        {/* Frequently Bought Together Bundle */}
        <div className="bg-white border border-black/5 rounded-[32px] p-6 sm:p-8 shadow-premium mb-12">
          <h2 className="font-heading font-bold text-lg text-brand-primary mb-6">Frequently Bought Together</h2>
          <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-brand-primary">
              <div className="flex items-center gap-3 bg-brand-light p-3 rounded-2xl border border-black/5">
                <img src={product.image} alt={product.name} className="w-12 h-12 object-contain" />
                <div>
                  <div className="font-bold text-[11px] max-w-[150px] truncate">{product.name}</div>
                  <div className="text-[10px] text-brand-secondary">Rp {discPrice.toLocaleString()}</div>
                </div>
              </div>
              <span className="text-xl font-bold">+</span>
              <div className="flex items-center gap-3 bg-brand-light p-3 rounded-2xl border border-black/5">
                <img src="https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=100&q=80" alt="Pentil WR3" className="w-12 h-12 object-contain" />
                <div>
                  <div className="font-bold text-[11px]">Pentil Tubeless CNC WR3</div>
                  <div className="text-[10px] text-brand-secondary">Rp 50,000</div>
                </div>
              </div>
              <span className="text-xl font-bold">+</span>
              <div className="flex items-center gap-3 bg-brand-light p-3 rounded-2xl border border-black/5">
                <img src="https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=100&q=80" alt="Sealant Liquid" className="w-12 h-12 object-contain" />
                <div>
                  <div className="font-bold text-[11px]">Cairan Anti-Bocor Sealant</div>
                  <div className="text-[10px] text-brand-secondary">Rp 35,000</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full md:w-auto md:text-right border-t border-black/5 md:border-0 pt-4 md:pt-0">
              <div className="flex items-end gap-2 md:justify-end">
                <span className="text-xs text-brand-secondary line-through">Rp {(discPrice + 85000).toLocaleString()}</span>
                <span className="text-lg font-bold text-brand-primary">Rp {(discPrice + 75000).toLocaleString()}</span>
              </div>
              <span className="text-[9px] text-brand-secondary font-semibold uppercase tracking-wider block">⚡ Bundle Discount Saved Rp 10,000</span>
              <button 
                onClick={() => {
                  addToCart(product, 1);
                  // Add helper bundle products (simulated using products collection)
                  const p1 = products.find(p => p.id === 'a1') || { id: 'a1', name: 'Pentil Tubeless WR3', price: 50000 } as Product;
                  const p2 = products.find(p => p.id === 'a2') || { id: 'a2', name: 'Cairan Anti-Bocor Maxxis', price: 35000 } as Product;
                  addToCart(p1, 1);
                  addToCart(p2, 1);
                  router.push('/cart');
                }}
                className="px-6 py-3 bg-brand-accent text-brand-primary text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-accent-dark hover:text-white transition-colors mt-2"
              >
                Buy 3-in-1 Bundle
              </button>
            </div>
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <section className="bg-white border border-black/5 rounded-[32px] p-6 sm:p-8 shadow-premium mb-12">
          <div className="flex items-center justify-between border-b border-black/5 pb-6 mb-6">
            <h2 className="font-heading font-bold text-lg text-brand-primary">Customer Reviews</h2>
            <span className="text-xs font-bold text-brand-secondary bg-brand-light px-3 py-1 rounded-full">
              ★ {product.rating} / 5.0
            </span>
          </div>

          {product.reviews && product.reviews.length > 0 ? (
            <div className="flex flex-col gap-6 divide-y divide-black/5">
              {product.reviews.map((rev) => {
                const isHelpful = helpfulReviews.includes(rev.id);
                return (
                  <div key={rev.id} className="pt-6 first:pt-0 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-brand-primary flex items-center gap-1.5">
                          {rev.customerName}
                          {rev.verified && (
                            <span className="text-[9px] font-semibold text-brand-success bg-brand-success/15 px-2 py-0.5 rounded-full uppercase tracking-wider">
                              Verified Buyer
                            </span>
                          )}
                        </span>
                        <div className="flex text-brand-accent-dark text-[9px] mt-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => '★').join('')}
                        </div>
                      </div>
                      <span className="text-[10px] text-brand-secondary font-medium flex items-center gap-1">
                        <Calendar size={12} /> {rev.date}
                      </span>
                    </div>

                    <p className="text-xs text-brand-secondary leading-relaxed font-medium">
                      {rev.comment}
                    </p>

                    <button 
                      onClick={() => handleHelpfulClick(rev.id)}
                      className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider w-fit px-3 py-1.5 border rounded-lg transition-colors ${
                        isHelpful 
                          ? 'bg-brand-accent-dark border-brand-accent-dark text-brand-accent font-black' 
                          : 'border-black/5 bg-brand-light hover:bg-white text-brand-secondary hover:text-brand-primary'
                      }`}
                    >
                      <ThumbsUp size={10} /> Helpful ({rev.helpfulCount + (isHelpful ? 1 : 0)})
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-6 text-center text-xs text-brand-secondary font-medium">
              No reviews available for this product yet. Be the first to review after purchasing!
            </div>
          )}
        </section>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="font-heading font-bold text-xl text-brand-primary mb-8 text-center sm:text-left">Related Motorcycle Tires</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((prod) => {
                const prodHasDiscount = prod.discount > 0;
                const prodDiscPrice = prod.price * (1 - prod.discount / 100);

                return (
                  <div 
                    key={prod.id} 
                    className="bg-white border border-black/5 rounded-[24px] shadow-premium hover:shadow-premium-hover transition-all duration-300 p-5 flex flex-col group relative"
                  >
                    <Link href={`/product/${prod.id}`} className="relative w-full h-44 bg-brand-light rounded-2xl overflow-hidden flex items-center justify-center p-4">
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" 
                      />
                    </Link>
                    <div className="flex flex-col mt-4 flex-grow">
                      <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest">{prod.brand}</span>
                      <h3 className="font-heading font-bold text-xs text-brand-primary mt-1 line-clamp-1">
                        <Link href={`/product/${prod.id}`} className="hover:text-brand-secondary transition-colors">
                          {prod.name}
                        </Link>
                      </h3>
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-light">
                        <div className="flex flex-col">
                          {prodHasDiscount ? (
                            <>
                              <span className="text-[9px] text-brand-secondary line-through">Rp {prod.price.toLocaleString()}</span>
                              <span className="text-xs font-bold text-brand-primary">Rp {prodDiscPrice.toLocaleString()}</span>
                            </>
                          ) : (
                            <span className="text-xs font-bold text-brand-primary">Rp {prod.price.toLocaleString()}</span>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(prod)}
                          className="p-2 bg-brand-accent-dark text-white rounded-lg hover:bg-brand-primary hover:text-brand-accent-dark transition-all"
                          aria-label="Add to Cart"
                        >
                          <ShoppingBag size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
