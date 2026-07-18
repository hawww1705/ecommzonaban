'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { User, ShoppingBag, Heart, Bell, Award, MapPin, Phone, Mail, Clock, Eye, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function AccountPageContent() {
  const { currentUser, orders, products, wishlist, toggleWishlist, addToCart, updateProfile } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTabParam = searchParams.get('tab') as 'profile' | 'orders' | 'wishlist' | 'notif' | null;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'notif'>('profile');
  const [selectedOrderTracking, setSelectedOrderTracking] = useState<string | null>(null);

  // Profile Form Edit states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [editSuccess, setEditSuccess] = useState(false);

  useEffect(() => {
    if (activeTabParam) {
      setActiveTab(activeTabParam);
    }
  }, [activeTabParam]);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone);
      setAddress(currentUser.address || '');
    }
  }, [currentUser]);

  // Set default selected order to track if there are orders
  useEffect(() => {
    if (orders.length > 0 && !selectedOrderTracking) {
      setSelectedOrderTracking(orders[0].id);
    }
  }, [orders, selectedOrderTracking]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, address });
    setEditSuccess(true);
    setTimeout(() => setEditSuccess(false), 3000);
  };

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  const activeOrderToTrack = orders.find(o => o.id === selectedOrderTracking);

  return (
    <div className="bg-brand-light min-h-screen py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Page title with points badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Customer Dashboard</span>
            <h1 className="font-heading font-bold text-3xl text-brand-primary">My Account</h1>
          </div>
          {currentUser && (
            <div className="bg-brand-accent-dark text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-premium w-fit">
              <Award className="text-brand-accent" size={20} />
              <div className="flex flex-col">
                <span className="text-[9px] text-brand-secondary font-bold uppercase tracking-wider">Available Rewards</span>
                <span className="text-sm font-black text-brand-accent">{currentUser.points.toLocaleString()} Points</span>
              </div>
            </div>
          )}
        </div>

        {/* Dashboard grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT: Sidebar Navigation Tabs */}
          <aside className="bg-white border border-black/5 p-4 rounded-[24px] shadow-premium flex flex-col gap-1.5 h-fit">
            {[
              { id: 'profile', name: 'Profile Details', icon: User },
              { id: 'orders', name: 'Order History', icon: ShoppingBag, count: orders.length },
              { id: 'wishlist', name: 'My Wishlist', icon: Heart, count: wishlist.length },
              { id: 'notif', name: 'Notifications', icon: Bell }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  router.push(`/account?tab=${tab.id}`);
                }}
                className={`w-full text-left py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                  activeTab === tab.id
                    ? 'bg-brand-accent-dark text-white shadow-sm'
                    : 'hover:bg-brand-light text-brand-secondary'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <tab.icon size={16} />
                  <span>{tab.name}</span>
                </div>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`px-2 py-0.5 rounded text-[10px] ${activeTab === tab.id ? 'bg-brand-accent text-brand-primary' : 'bg-brand-light text-brand-primary font-bold'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </aside>

          {/* RIGHT: Content panel */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            
            {/* 1. PROFILE DETAILS TAB */}
            {activeTab === 'profile' && currentUser && (
              <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[28px] shadow-premium flex flex-col gap-6">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4">Personal Details</h2>
                
                <form onSubmit={handleUpdateProfile} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-brand-secondary uppercase">Display Name</label>
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary" 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-brand-secondary uppercase">Email Address</label>
                      <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none" 
                      />
                    </div>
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

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-brand-secondary uppercase">Saved Shipping Address</label>
                    <textarea 
                      rows={3}
                      value={address} 
                      onChange={(e) => setAddress(e.target.value)} 
                      className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-primary resize-none" 
                    />
                  </div>

                  <div className="flex items-center gap-4 mt-2">
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-brand-accent-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-colors"
                    >
                      Save Changes
                    </button>
                    {editSuccess && (
                      <span className="text-xs text-brand-success font-semibold">Profile details updated successfully!</span>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* 2. ORDER HISTORY TAB WITH REAL-TIME TIMELINE */}
            {activeTab === 'orders' && (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Orders side list */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary mb-2">Select Order to Track</h2>
                  {orders.length > 0 ? (
                    orders.map(ord => (
                      <div 
                        key={ord.id}
                        onClick={() => setSelectedOrderTracking(ord.id)}
                        className={`p-4 border rounded-[20px] cursor-pointer transition-all ${
                          selectedOrderTracking === ord.id 
                            ? 'border-brand-primary bg-white shadow-premium' 
                            : 'border-black/5 bg-white/50 hover:bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-brand-primary">{ord.id}</span>
                          <span className={`px-2 py-0.5 rounded-[6px] text-[9px] font-bold uppercase ${
                            ord.status === 'Completed' ? 'bg-brand-success/15 text-brand-success' :
                            ord.status === 'Cancelled' ? 'bg-brand-error/15 text-brand-error' :
                            'bg-brand-warning/15 text-brand-warning'
                          }`}>
                            {ord.status}
                          </span>
                        </div>
                        <div className="text-[10px] text-brand-secondary mt-2">
                          Rp {ord.total.toLocaleString()} • {ord.items.length} items
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 bg-white border border-black/5 rounded-2xl text-center text-xs text-brand-secondary font-medium">
                      No orders placed yet.
                    </div>
                  )}
                </div>

                {/* Tracking Details display */}
                <div className="md:col-span-3">
                  {activeOrderToTrack ? (
                    <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-6">
                      <div className="border-b border-black/5 pb-4">
                        <span className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider">Tracking Timeline for</span>
                        <h3 className="font-heading font-bold text-lg text-brand-primary mt-1">{activeOrderToTrack.id}</h3>
                      </div>

                      {/* Realtime Timeline steps */}
                      <div className="flex flex-col gap-6 pl-4 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-black/5">
                        {activeOrderToTrack.trackingTimeline.map((step, idx) => (
                          <div key={idx} className="flex gap-4 items-start relative">
                            {/* Dot indicator */}
                            <span className={`absolute -left-[14px] w-4 h-4 rounded-full border-2 ${
                              step.done 
                                ? 'bg-brand-success border-white ring-2 ring-brand-success/30' 
                                : 'bg-white border-black/20'
                            }`}></span>
                            
                            <div className="flex flex-col text-xs">
                              <span className={`font-bold ${step.done ? 'text-brand-primary' : 'text-brand-secondary'}`}>
                                {step.status}
                              </span>
                              <span className="text-[9px] text-brand-secondary font-semibold mt-0.5">
                                {step.done ? step.time || 'Completed' : 'Awaiting status update'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Info details brief */}
                      <div className="mt-4 pt-4 border-t border-black/5 text-[11px] text-brand-secondary flex flex-col gap-2 font-medium">
                        <div>📍 <strong>Address:</strong> {activeOrderToTrack.address}</div>
                        <div>📦 <strong>Courier Option:</strong> {activeOrderToTrack.courier}</div>
                        <div>🏍️ <strong>Ride Model:</strong> {activeOrderToTrack.vehicle}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium text-center py-12 text-xs text-brand-secondary">
                      Select an order from the list to display tracking logs.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* 3. MY WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4 mb-6">My Wishlist</h2>
                
                {wishlistProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {wishlistProducts.map(prod => (
                      <div 
                        key={prod.id} 
                        className="bg-brand-light border border-black/5 rounded-[22px] p-4 flex flex-col group relative"
                      >
                        {/* Remove from wishlist */}
                        <button 
                          onClick={() => toggleWishlist(prod.id)}
                          className="absolute top-3 right-3 p-2 bg-white/80 border border-black/5 rounded-full text-brand-error z-10"
                        >
                          <Trash2 size={12} />
                        </button>

                        <div className="relative w-full h-32 bg-white rounded-xl overflow-hidden flex items-center justify-center p-2">
                          <img src={prod.image} alt={prod.name} className="max-h-full max-w-full object-contain" />
                        </div>

                        <div className="flex flex-col mt-3 flex-grow">
                          <span className="text-[8px] font-bold text-brand-secondary uppercase tracking-widest">{prod.brand}</span>
                          <h4 className="font-heading font-bold text-xs text-brand-primary mt-0.5 truncate">{prod.name}</h4>
                          <span className="text-[9px] text-brand-secondary font-bold mt-1">{prod.sizeText}</span>
                          
                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-black/5">
                            <span className="text-xs font-bold text-brand-primary">Rp {prod.price.toLocaleString()}</span>
                            <button
                              onClick={() => {
                                addToCart(prod);
                                router.push('/cart');
                              }}
                              className="px-3 py-1.5 bg-brand-accent-dark text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1"
                            >
                              Buy <ArrowRight size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-xs text-brand-secondary font-medium">
                    No items in wishlist.
                  </div>
                )}
              </div>
            )}

            {/* 4. NOTIFICATIONS TAB */}
            {activeTab === 'notif' && (
              <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-4">
                <h2 className="font-heading font-bold text-lg text-brand-primary border-b border-black/5 pb-4">Notifications</h2>
                
                {orders.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {orders.map((ord, idx) => (
                      <div key={idx} className="p-4 bg-brand-light rounded-xl border border-black/5 flex items-start gap-3">
                        <span className="p-2 bg-brand-accent/20 text-brand-accent-dark rounded-lg">🔔</span>
                        <div className="text-xs">
                          <div className="font-bold text-brand-primary">Order {ord.id} status updated to &quot;{ord.status}&quot;</div>
                          <p className="text-brand-secondary mt-0.5">Your package is processed with shipment courier {ord.courier}. You can view real-time timeline logs.</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-xs text-brand-secondary font-medium">
                    No notifications yet.
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-xs text-brand-secondary">Loading Account...</div>}>
      <AccountPageContent />
    </Suspense>
  );
}
