'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp, CartItem } from '@/context/AppContext';
import { ArrowLeft, User, Phone, MapPin, Truck, CreditCard, ShieldCheck, CheckCircle2, Ticket } from 'lucide-react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

function CheckoutPageContent() {
  const { cart, placeOrder } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const discountParam = searchParams.get('discount');
  const discountPct = discountParam ? parseInt(discountParam) : 0;

  // Checkout Form States
  const [step, setStep] = useState(1); // 1: Info & Address, 2: Courier, 3: Payment, 4: Success
  
  // Shipping form fields
  const [name, setName] = useState('Hizkia Ariel Wijono');
  const [phone, setPhone] = useState('085123456789');
  const [address, setAddress] = useState('Jl. Jenderal Sudirman No. 42, Cabean, Semarang Barat');
  const [city, setCity] = useState('Semarang');
  const [postalCode, setPostalCode] = useState('50141');
  const [vehicle, setVehicle] = useState('Honda Vario 150');
  const [service, setService] = useState('Pemasangan Ban di Bengkel (Gratis)');

  // Courier states
  const [selectedCourier, setSelectedCourier] = useState('jne');
  const [selectedService, setSelectedService] = useState('reg');
  const [shippingCost, setShippingCost] = useState(25000);

  // Payment states
  const [selectedPayment, setSelectedPayment] = useState('qris');
  const [placedOrderDetails, setPlacedOrderDetails] = useState<any>(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => {
    const price = item.product.price * (1 - item.product.discount / 100);
    return sum + price * item.quantity;
  }, 0);

  const discountAmount = subtotal * (discountPct / 100);
  const tax = (subtotal - discountAmount) * 0.11; // 11% VAT
  const total = subtotal - discountAmount + tax + shippingCost;

  // Sync shipping cost based on courier & service Selection
  useEffect(() => {
    let cost = 0;
    if (selectedCourier === 'jne') {
      cost = selectedService === 'yes' ? 45000 : 25000;
    } else if (selectedCourier === 'jnt') {
      cost = 22000;
    } else if (selectedCourier === 'sicepat') {
      cost = selectedService === 'best' ? 38000 : 20000;
    }
    setShippingCost(cost);
  }, [selectedCourier, selectedService]);

  // Handle Order Placement
  const handlePlaceOrder = () => {
    setPaymentProcessing(true);
    
    // Simulate payment gateway (Midtrans interface delay)
    setTimeout(() => {
      setPaymentProcessing(false);
      
      const fullAddressString = `${address}, ${city}, ${postalCode}`;
      const courierLabel = `${selectedCourier.toUpperCase()} (${selectedService.toUpperCase()})`;
      
      const ord = placeOrder({
        customerName: name,
        customerPhone: phone,
        vehicle: vehicle,
        service: service,
        items: cart,
        subtotal: subtotal,
        shippingCost: shippingCost,
        tax: tax,
        discountAmount: discountAmount,
        total: total,
        paymentMethod: selectedPayment.toUpperCase(),
        address: fullAddressString,
        courier: courierLabel
      });

      setPlacedOrderDetails(ord);
      setStep(4);
      
      // Fire celebration confetti!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 2000);
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-24 text-center">
        <h2 className="font-heading font-bold text-xl text-brand-primary mb-4">No Items for Checkout</h2>
        <Link href="/shop" className="px-6 py-3 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-light min-h-screen py-12">
      <div className="max-w-[1000px] mx-auto px-6">
        
        {/* Back link */}
        {step < 4 && (
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : router.push('/cart')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </button>
        )}

        {/* Progress Timeline Header */}
        {step < 4 && (
          <div className="flex items-center justify-between max-w-lg mx-auto mb-12">
            <button onClick={() => setStep(1)} className="flex flex-col items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-brand-accent-dark text-white' : 'bg-white border text-brand-secondary'}`}>1</span>
              <span className="text-[10px] font-bold text-brand-primary uppercase">Shipping</span>
            </button>
            <div className={`flex-grow h-0.5 mx-2 ${step >= 2 ? 'bg-brand-accent-dark' : 'bg-black/10'}`}></div>
            <button onClick={() => step >= 2 && setStep(2)} className="flex flex-col items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-brand-accent-dark text-white' : 'bg-white border text-brand-secondary'}`}>2</span>
              <span className="text-[10px] font-bold text-brand-primary uppercase">Courier</span>
            </button>
            <div className={`flex-grow h-0.5 mx-2 ${step >= 3 ? 'bg-brand-accent-dark' : 'bg-black/10'}`}></div>
            <button onClick={() => step >= 3 && setStep(3)} className="flex flex-col items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-brand-accent-dark text-white' : 'bg-white border text-brand-secondary'}`}>3</span>
              <span className="text-[10px] font-bold text-brand-primary uppercase">Payment</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* LEFT: Step Details panel */}
          <div className="lg:col-span-2">
            
            {/* STEP 1: Shipping Address Information */}
            {step === 1 && (
              <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4 flex items-center gap-2">
                  <User size={18} /> Shipping & Vehicle Info
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Full Name</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Phone Number</label>
                    <input 
                      type="tel" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Street Address</label>
                  <input 
                    type="text" 
                    value={address} 
                    onChange={(e) => setAddress(e.target.value)} 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary" 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">City</label>
                    <input 
                      type="text" 
                      value={city} 
                      onChange={(e) => setCity(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Postal Code</label>
                    <input 
                      type="text" 
                      value={postalCode} 
                      onChange={(e) => setPostalCode(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-black/5 pt-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Motorcycle Model (Untuk Pengecekan Ukuran)</label>
                    <input 
                      type="text" 
                      value={vehicle} 
                      onChange={(e) => setVehicle(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary"
                      placeholder="e.g. Honda Vario 150" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Layanan Tambahan</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="px-4 py-3 bg-brand-light border border-black/5 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary"
                    >
                      <option value="Pemasangan Ban di Bengkel (Gratis)">Pasang di Bengkel Zona Ban (Gratis)</option>
                      <option value="Home Delivery & Pemasangan (+Rp 50,000)">Home Delivery + Pasang di Rumah (+Rp 50rb)</option>
                      <option value="Kirim Cargo Ke Alamat Rumah">Kirim Saja Ke Alamat Rumah</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 text-center"
                >
                  Continue to Shipping Courier
                </button>
              </div>
            )}

            {/* STEP 2: Courier & Delivery Selection (RajaOngkir mockup) */}
            {step === 2 && (
              <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4 flex items-center gap-2">
                  <Truck size={18} /> Select Courier Service
                </h2>
                
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider block">Available Carriers (Semarang Hub)</span>
                  
                  {/* JNE option */}
                  <div 
                    onClick={() => { setSelectedCourier('jne'); setSelectedService('reg'); }}
                    className={`p-4 border rounded-2xl cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                      selectedCourier === 'jne' ? 'border-brand-primary bg-brand-light' : 'border-black/5 hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-heading font-black text-brand-primary italic">JNE</span>
                      <div>
                        <span className="text-xs font-bold text-brand-primary block">JNE Courier Express</span>
                        <span className="text-[10px] text-brand-secondary">Est. Delivery 2 - 3 Days</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedCourier('jne'); setSelectedService('reg'); }}
                        className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all ${
                          selectedCourier === 'jne' && selectedService === 'reg' ? 'bg-brand-accent-dark border-brand-accent-dark text-white' : 'border-black/10 text-brand-secondary bg-white'
                        }`}
                      >
                        REG (Rp 25k)
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedCourier('jne'); setSelectedService('yes'); }}
                        className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all ${
                          selectedCourier === 'jne' && selectedService === 'yes' ? 'bg-brand-accent-dark border-brand-accent-dark text-white' : 'border-black/10 text-brand-secondary bg-white'
                        }`}
                      >
                        YES Overnight (Rp 45k)
                      </button>
                    </div>
                  </div>

                  {/* J&T option */}
                  <div 
                    onClick={() => { setSelectedCourier('jnt'); setSelectedService('ez'); }}
                    className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between gap-4 transition-all ${
                      selectedCourier === 'jnt' ? 'border-brand-primary bg-brand-light' : 'border-black/5 hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-heading font-black text-brand-primary italic">J&T</span>
                      <div>
                        <span className="text-xs font-bold text-brand-primary block">J&T Express EZ</span>
                        <span className="text-[10px] text-brand-secondary">Est. Delivery 2 - 4 Days</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-brand-primary">Rp 22,000</span>
                  </div>

                  {/* SiCepat option */}
                  <div 
                    onClick={() => { setSelectedCourier('sicepat'); setSelectedService('reg'); }}
                    className={`p-4 border rounded-2xl cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                      selectedCourier === 'sicepat' ? 'border-brand-primary bg-brand-light' : 'border-black/5 hover:border-black/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-heading font-black text-brand-primary italic">SiCepat</span>
                      <div>
                        <span className="text-xs font-bold text-brand-primary block">SiCepat Ekspres</span>
                        <span className="text-[10px] text-brand-secondary">Est. Delivery 1 - 3 Days</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedCourier('sicepat'); setSelectedService('reg'); }}
                        className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all ${
                          selectedCourier === 'sicepat' && selectedService === 'reg' ? 'bg-brand-accent-dark border-brand-accent-dark text-white' : 'border-black/10 text-brand-secondary bg-white'
                        }`}
                      >
                        REG (Rp 20k)
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedCourier('sicepat'); setSelectedService('best'); }}
                        className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all ${
                          selectedCourier === 'sicepat' && selectedService === 'best' ? 'bg-brand-accent-dark border-brand-accent-dark text-white' : 'border-black/10 text-brand-secondary bg-white'
                        }`}
                      >
                        BEST Next Day (Rp 38k)
                      </button>
                    </div>
                  </div>

                </div>

                <button
                  onClick={() => setStep(3)}
                  className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 text-center"
                >
                  Continue to Payment Selection
                </button>
              </div>
            )}

            {/* STEP 3: Payment Options & Midtrans Simulator */}
            {step === 3 && (
              <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4 flex items-center gap-2">
                  <CreditCard size={18} /> Select Payment Method
                </h2>
                
                <div className="flex flex-col gap-4">
                  {/* QRIS Option */}
                  <div 
                    onClick={() => setSelectedPayment('qris')}
                    className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between gap-4 transition-all ${
                      selectedPayment === 'qris' ? 'border-brand-primary bg-brand-light' : 'border-black/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base font-bold text-brand-primary">QRIS Instant Payment</span>
                      <span className="text-[8px] bg-brand-success/15 font-bold text-brand-success px-2 py-0.5 rounded uppercase">Auto Verified</span>
                    </div>
                    <span className="font-heading font-black text-xs text-brand-primary">QRIS</span>
                  </div>

                  {/* QRIS payment scan code mockup */}
                  {selectedPayment === 'qris' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-brand-light p-6 rounded-2xl border border-black/5 flex flex-col items-center gap-3 text-center"
                    >
                      <span className="text-xs font-bold text-brand-primary">Scan QR Code Below to Pay</span>
                      {/* Fake QR code generation */}
                      <div className="relative w-40 h-40 bg-white border p-2 rounded-xl">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=zonabansemarangpayment-qris" alt="QRIS Mock" className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[10px] text-brand-secondary font-semibold">Supports GoPay, OVO, ShopeePay, Dana, & Bank M-Banking Apps.</span>
                    </motion.div>
                  )}

                  {/* Virtual Account Option */}
                  <div 
                    onClick={() => setSelectedPayment('va')}
                    className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between gap-4 transition-all ${
                      selectedPayment === 'va' ? 'border-brand-primary bg-brand-light' : 'border-black/5'
                    }`}
                  >
                    <span className="text-base font-bold text-brand-primary">Virtual Account Transfer</span>
                    <span className="font-heading font-black text-xs text-brand-primary">M-BANK VA</span>
                  </div>

                  {/* Virtual Account display details */}
                  {selectedPayment === 'va' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-brand-light p-4 rounded-2xl border border-black/5 flex flex-col gap-2 text-xs"
                    >
                      <div className="flex justify-between">
                        <span className="text-brand-secondary font-semibold">Bank Name:</span>
                        <span className="text-brand-primary font-bold">Bank BCA / Mandiri</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-secondary font-semibold">Virtual Account No:</span>
                        <span className="text-brand-primary font-black text-sm tracking-wider">8829 0851 2345 6789</span>
                      </div>
                      <div className="flex justify-between border-t border-black/5 pt-2 mt-1">
                        <span className="text-brand-secondary font-semibold">Account Name:</span>
                        <span className="text-brand-primary font-bold">ZONA BAN SEMARANG</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Credit Card Option */}
                  <div 
                    onClick={() => setSelectedPayment('cc')}
                    className={`p-4 border rounded-2xl cursor-pointer flex items-center justify-between gap-4 transition-all ${
                      selectedPayment === 'cc' ? 'border-brand-primary bg-brand-light' : 'border-black/5'
                    }`}
                  >
                    <span className="text-base font-bold text-brand-primary">Credit Card (Visa / Mastercard)</span>
                    <span className="font-heading font-black text-xs text-brand-primary">VISA/MC</span>
                  </div>

                  {selectedPayment === 'cc' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-brand-light p-4 rounded-2xl border border-black/5 flex flex-col gap-3"
                    >
                      <input 
                        type="text" 
                        placeholder="Card Number (4111 2222 3333 4444)" 
                        className="w-full px-3 py-2 bg-white border border-black/5 rounded-xl text-xs font-semibold" 
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input 
                          type="text" 
                          placeholder="MM/YY" 
                          className="px-3 py-2 bg-white border border-black/5 rounded-xl text-xs font-semibold" 
                        />
                        <input 
                          type="password" 
                          placeholder="CVV" 
                          className="px-3 py-2 bg-white border border-black/5 rounded-xl text-xs font-semibold" 
                        />
                      </div>
                    </motion.div>
                  )}

                </div>

                {/* Submit Payment Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={paymentProcessing}
                  className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 text-center flex items-center justify-center gap-2"
                >
                  {paymentProcessing ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                      Midtrans Processing...
                    </>
                  ) : (
                    `Pay & Confirm Order • Rp ${total.toLocaleString()}`
                  )}
                </button>
              </div>
            )}

            {/* STEP 4: Checkout Success timeline and overview */}
            {step === 4 && placedOrderDetails && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-black/5 p-6 sm:p-8 rounded-[32px] shadow-premium flex flex-col items-center gap-6 text-center"
              >
                <div className="w-16 h-16 bg-brand-success/10 rounded-full flex items-center justify-center text-brand-success">
                  <CheckCircle2 size={32} />
                </div>
                
                <div>
                  <span className="text-xs font-bold text-brand-success uppercase tracking-widest block mb-1">Payment Successful</span>
                  <h2 className="font-heading font-black text-2xl text-brand-primary">Thank You for Your Order!</h2>
                  <p className="text-xs text-brand-secondary mt-2 max-w-sm">Your order is being processed. You have earned <strong>{placedOrderDetails.pointsEarned}</strong> points!</p>
                </div>

                <div className="w-full bg-brand-light border border-black/5 p-5 rounded-2xl flex flex-col gap-3 text-xs text-left max-w-md">
                  <div className="flex justify-between border-b border-black/5 pb-2">
                    <span className="text-brand-secondary font-semibold">Order Tracking ID:</span>
                    <span className="text-brand-primary font-bold">{placedOrderDetails.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-secondary font-semibold">Vehicle:</span>
                    <span className="text-brand-primary font-bold">{placedOrderDetails.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-secondary font-semibold">Service Type:</span>
                    <span className="text-brand-primary font-bold">{placedOrderDetails.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-secondary font-semibold">Paid Method:</span>
                    <span className="text-brand-primary font-bold">{placedOrderDetails.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between border-t border-black/5 pt-2 mt-1">
                    <span className="text-brand-secondary font-bold">Total Bill Paid:</span>
                    <span className="text-brand-primary font-black text-sm">Rp {placedOrderDetails.total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-4 w-full max-w-xs mt-2">
                  <Link 
                    href="/account?tab=orders" 
                    className="w-1/2 py-3 bg-brand-accent-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center hover:bg-brand-primary transition-colors"
                  >
                    Track Order
                  </Link>
                  <Link 
                    href="/" 
                    className="w-1/2 py-3 border border-black/10 text-brand-primary rounded-xl text-xs font-bold uppercase tracking-wider text-center hover:bg-brand-light transition-colors"
                  >
                    Back Home
                  </Link>
                </div>
              </motion.div>
            )}

          </div>

          {/* RIGHT: Mini Shopping Bag details preview */}
          {step < 4 && (
            <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-4">
              <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary border-b border-black/5 pb-4">
                Order Review
              </h2>
              
              <div className="max-h-60 overflow-y-auto flex flex-col gap-4 divide-y divide-black/5 no-scrollbar">
                {cart.map((item: CartItem) => {
                  const product = item.product;
                  const itemPrice = product.price * (1 - product.discount / 100);
                  
                  return (
                    <div key={product.id} className="flex gap-3 pt-3 first:pt-0 items-center text-xs">
                      <div className="w-10 h-10 bg-brand-light rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                        <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="overflow-hidden flex-grow">
                        <div className="font-bold text-brand-primary truncate">{product.name}</div>
                        <div className="text-[10px] text-brand-secondary font-semibold">{item.quantity} x Rp {itemPrice.toLocaleString()}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-black/5 pt-4 flex flex-col gap-2.5 text-xs text-brand-secondary font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-brand-primary font-bold">Rp {subtotal.toLocaleString()}</span>
                </div>
                
                {discountPct > 0 && (
                  <div className="flex justify-between text-brand-error">
                    <span>Discount ({discountPct}%)</span>
                    <span>- Rp {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Estimated Tax (11%)</span>
                  <span className="text-brand-primary font-bold">Rp {tax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping Cost</span>
                  <span className="text-brand-primary font-bold">Rp {shippingCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between border-t border-black/5 pt-3 text-sm text-brand-primary font-bold">
                  <span>Total Amount</span>
                  <span className="text-base text-brand-primary font-black">Rp {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Secure transaction lock note */}
              <div className="bg-brand-light p-3 rounded-xl border border-black/5 flex items-center gap-2 mt-2">
                <ShieldCheck size={16} className="text-brand-success flex-shrink-0" />
                <span className="text-[10px] text-brand-secondary font-semibold">Secured by SSL 256-bit encryption.</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-xs text-brand-secondary">Loading Checkout...</div>}>
      <CheckoutPageContent />
    </Suspense>
  );
}
