'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, Ticket, ShieldCheck, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart } = useApp();
  const router = useRouter();

  // Coupon Voucher codes state
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherDiscount, setVoucherDiscount] = useState(0); // in percent
  const [voucherError, setVoucherError] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState('');

  // Apply Voucher handler
  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError('');
    const code = voucherCode.toUpperCase().trim();
    
    if (code === 'ZONABANNEW') {
      setVoucherDiscount(10); // 10% off
      setAppliedVoucher('ZONABANNEW (10% Off)');
      setVoucherCode('');
    } else if (code === 'MERDEKARIDER') {
      setVoucherDiscount(15); // 15% off
      setAppliedVoucher('MERDEKARIDER (15% Off)');
      setVoucherCode('');
    } else {
      setVoucherError('Invalid voucher code. Try "ZONABANNEW" or "MERDEKARIDER".');
    }
  };

  const handleRemoveVoucher = () => {
    setVoucherDiscount(0);
    setAppliedVoucher('');
    setVoucherError('');
  };

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => {
    const price = item.product.price * (1 - item.product.discount / 100);
    return sum + price * item.quantity;
  }, 0);

  const discountAmount = subtotal * (voucherDiscount / 100);
  const tax = (subtotal - discountAmount) * 0.11; // 11% VAT
  const total = subtotal - discountAmount + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-24 text-center flex flex-col items-center gap-4">
        <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center text-brand-secondary">
          <ShoppingBag size={32} />
        </div>
        <h2 className="font-heading font-bold text-xl text-brand-primary">Your Cart is Empty</h2>
        <p className="text-xs text-brand-secondary max-w-sm">Looks like you haven&apos;t added any premium motorcycle tires or custom wheels to your shopping bag yet.</p>
        <Link 
          href="/shop" 
          className="px-8 py-4 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-brand-primary hover:text-brand-accent-dark transition-colors mt-2 shadow-premium"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-light min-h-screen py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Title */}
        <h1 className="font-heading font-bold text-3xl text-brand-primary mb-10">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* LEFT: Cart Items list */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cart.map((item) => {
              const product = item.product;
              const hasDiscount = product.discount > 0;
              const unitPrice = product.price * (1 - product.discount / 100);
              const itemTotal = unitPrice * item.quantity;

              return (
                <div 
                  key={product.id}
                  className="bg-white border border-black/5 p-4 sm:p-6 rounded-[24px] shadow-premium flex items-center gap-4 sm:gap-6"
                >
                  {/* Product Thumbnail */}
                  <div className="relative w-20 h-20 bg-brand-light rounded-2xl overflow-hidden p-2 flex-shrink-0 flex items-center justify-center">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                  </div>

                  {/* Info details */}
                  <div className="flex-grow min-w-0">
                    <span className="text-[8px] font-bold text-brand-secondary uppercase tracking-widest block">{product.brand}</span>
                    <h3 className="font-heading font-bold text-sm text-brand-primary truncate mt-0.5">
                      <Link href={`/product/${product.id}`} className="hover:text-brand-secondary transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <span className="text-[9px] bg-brand-light px-2 py-0.5 rounded text-brand-secondary font-bold inline-block mt-2">
                      {product.sizeText}
                    </span>

                    {/* Mobile Quantity selector layout */}
                    <div className="flex sm:hidden items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                          className="w-6 h-6 bg-brand-light rounded-full flex items-center justify-center text-xs font-bold text-brand-primary"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-brand-primary w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                          className="w-6 h-6 bg-brand-light rounded-full flex items-center justify-center text-xs font-bold text-brand-primary"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-xs font-bold text-brand-primary">Rp {itemTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Desktop Quantity selection and Pricing details */}
                  <div className="hidden sm:flex items-center gap-8 flex-shrink-0">
                    {/* Qty Counter */}
                    <div className="flex items-center border border-black/5 bg-brand-light rounded-xl px-2 py-1 justify-between gap-3">
                      <button 
                        onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full bg-white hover:bg-brand-accent transition-colors flex items-center justify-center font-bold text-brand-primary text-xs shadow-sm"
                      >
                        -
                      </button>
                      <span className="font-heading font-bold text-xs text-brand-primary w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full bg-white hover:bg-brand-accent transition-colors flex items-center justify-center font-bold text-brand-primary text-xs shadow-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right w-24">
                      {hasDiscount ? (
                        <>
                          <div className="text-[9px] text-brand-secondary line-through">Rp {(product.price * item.quantity).toLocaleString()}</div>
                          <div className="text-xs font-bold text-brand-primary">Rp {itemTotal.toLocaleString()}</div>
                        </>
                      ) : (
                        <div className="text-xs font-bold text-brand-primary">Rp {itemTotal.toLocaleString()}</div>
                      )}
                    </div>

                    {/* Delete button */}
                    <button 
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 hover:bg-brand-error/10 hover:text-brand-error text-brand-secondary rounded-lg transition-all"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Mobile delete button */}
                  <button 
                    onClick={() => removeFromCart(product.id)}
                    className="sm:hidden p-2 text-brand-secondary hover:text-brand-error ml-auto"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Cart Summary details */}
          <div className="flex flex-col gap-6">
            
            {/* Voucher input form */}
            <div className="bg-white border border-black/5 p-6 rounded-[24px] shadow-premium">
              <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-4 flex items-center gap-1.5">
                <Ticket size={14} /> Apply Voucher
              </h2>
              {appliedVoucher ? (
                <div className="bg-brand-accent/25 border border-brand-accent px-3 py-2.5 rounded-xl text-xs text-brand-primary font-bold flex items-center justify-between">
                  <span>🎟️ Code: {appliedVoucher}</span>
                  <button 
                    onClick={handleRemoveVoucher}
                    className="text-[10px] text-brand-error font-black uppercase hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyVoucher} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter voucher code (e.g. ZONABANNEW)"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    className="w-full bg-brand-light border-0 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary uppercase font-semibold"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-accent-dark text-white font-heading font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-primary hover:text-brand-accent-dark transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {voucherError && (
                <span className="text-[10px] text-brand-error font-semibold mt-2 block">{voucherError}</span>
              )}
            </div>

            {/* Final pricing calculations & Checkout button */}
            <div className="bg-white border border-black/5 p-6 rounded-[24px] shadow-premium flex flex-col gap-4">
              <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary border-b border-black/5 pb-4">
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 text-xs text-brand-secondary font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-brand-primary font-bold">Rp {subtotal.toLocaleString()}</span>
                </div>
                
                {voucherDiscount > 0 && (
                  <div className="flex justify-between text-brand-error">
                    <span>Discount ({voucherDiscount}%)</span>
                    <span>- Rp {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Estimated Tax (PPN 11%)</span>
                  <span className="text-brand-primary font-bold">Rp {tax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between border-t border-black/5 pt-3 text-sm text-brand-primary font-bold">
                  <span>Estimated Total</span>
                  <span className="text-lg text-brand-primary font-black">Rp {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Secure note */}
              <div className="bg-brand-light p-3 rounded-xl border border-black/5 flex items-center gap-2 mt-2">
                <ShieldCheck size={16} className="text-brand-success flex-shrink-0" />
                <span className="text-[10px] text-brand-secondary font-semibold">Taxes calculated. Final shipping rates computed during checkout.</span>
              </div>

              {/* Action Button to Checkout Page */}
              <button
                onClick={() => router.push(`/checkout?discount=${voucherDiscount}`)}
                className="w-full py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all flex items-center justify-center gap-2 shadow-premium group mt-2"
              >
                Proceed to Checkout
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
