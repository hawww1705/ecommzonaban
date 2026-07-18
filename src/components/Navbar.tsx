'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useApp, Product } from '@/context/AppContext';
import { Search, Heart, ShoppingCart, User, LogOut, ShieldAlert, ArrowRight, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { cart, wishlist, currentUser, loginAs, logout } = useApp();
  const { products } = useApp();
  
  const pathname = usePathname();
  const router = useRouter();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // 1. Detect scroll to toggle sticky navbar style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Click outside triggers to close modals
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3. Handle live search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.compatibility.toLowerCase().includes(q)
    ).slice(0, 5); // limit search suggestions to 5
    setSearchResults(filtered);
  }, [searchQuery, products]);

  // Navigate to product detail and close search
  const handleSearchResultClick = (id: string) => {
    setSearchQuery('');
    setSearchOpen(false);
    router.push(`/product/${id}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'py-4 glass-nav shadow-premium' 
          : 'py-6 bg-white/0 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative w-12 h-10">
            <Image 
              src="/logo.png" 
              alt="Logo Zona Ban" 
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
          <span className="font-heading font-bold text-lg tracking-wider text-brand-primary hidden sm:inline-block">
            ZONA BAN
          </span>
        </Link>

        {/* Center Menu Links */}
        <nav className="hidden md:flex items-center gap-8 font-heading text-xs font-bold uppercase tracking-wider text-brand-secondary">
          <Link href="/" className={`hover:text-brand-primary transition-colors ${pathname === '/' ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            Home
          </Link>
          <Link href="/shop" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/shop') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            Shop
          </Link>
          <Link href="/services" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/services') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            Services
          </Link>
          <Link href="/about" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/about') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            About
          </Link>
          <Link href="/gallery" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/gallery') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            Gallery
          </Link>
          <Link href="/contact" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/contact') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            Contact
          </Link>
          <Link href="/faq" className={`hover:text-brand-primary transition-colors ${pathname.startsWith('/faq') ? 'text-brand-primary border-b-2 border-brand-accent pb-1' : ''}`}>
            FAQ
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          
          {/* Predictive Search Bar */}
          <div ref={searchRef} className="relative">
            <button 
              onClick={() => setSearchOpen(!searchOpen)} 
              className="p-2.5 rounded-full hover:bg-brand-light transition-colors text-brand-primary"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            
            {searchOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-black/5 rounded-2xl shadow-premium p-4 z-50">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search tire brand, size, motor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-brand-light border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    autoFocus
                  />
                  <Search size={16} className="absolute left-3.5 top-3.5 text-brand-secondary" />
                </div>
                
                {/* Search Results / Suggestions */}
                {searchQuery && (
                  <div className="mt-3 divide-y divide-black/5">
                    {searchResults.length > 0 ? (
                      searchResults.map(prod => (
                        <button
                          key={prod.id}
                          onClick={() => handleSearchResultClick(prod.id)}
                          className="w-full py-2.5 text-left hover:bg-brand-light transition-colors px-2 rounded-lg flex items-center gap-3"
                        >
                          <div className="relative w-10 h-10 bg-brand-light rounded overflow-hidden flex-shrink-0">
                            <img src={prod.image} alt={prod.name} className="w-full h-full object-contain" />
                          </div>
                          <div className="overflow-hidden">
                            <div className="text-xs font-bold text-brand-primary truncate">{prod.name}</div>
                            <div className="text-[10px] text-brand-secondary truncate">{prod.brand} • {prod.sizeText}</div>
                          </div>
                          <div className="ml-auto text-xs font-bold text-brand-primary">
                            Rp {prod.price.toLocaleString()}
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="py-4 text-center text-xs text-brand-secondary">
                        No products match your search.
                      </div>
                    )}
                  </div>
                )}
                
                {/* Popular searches suggestions */}
                {!searchQuery && (
                  <div className="mt-4">
                    <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider block mb-2">Popular Searches</span>
                    <div className="flex flex-wrap gap-2">
                      {['Maxxis Victra', 'Pirelli Angel', 'NMAX', 'R14', 'Tubeless'].map(term => (
                        <button
                          key={term}
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1 bg-brand-light text-xs rounded-full hover:bg-brand-accent hover:text-brand-primary transition-colors text-brand-secondary"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist */}
          <Link 
            href="/account?tab=wishlist" 
            className="p-2.5 rounded-full hover:bg-brand-light transition-colors relative text-brand-primary"
            aria-label="Wishlist"
          >
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-error text-[9px] font-bold text-white flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Shopping Cart */}
          <Link 
            href="/cart" 
            className="p-2.5 rounded-full hover:bg-brand-light transition-colors relative text-brand-primary"
            aria-label="Shopping Cart"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-accent text-[9px] font-black text-brand-primary flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile Dropdown */}
          <div ref={profileRef} className="relative">
            <button 
              onClick={() => setProfileOpen(!profileOpen)} 
              className="p-2.5 rounded-full hover:bg-brand-light transition-colors flex items-center justify-center text-brand-primary"
              aria-label="User profile"
            >
              <User size={18} />
            </button>
            
            {profileOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-black/5 rounded-2xl shadow-premium p-4 z-50">
                {currentUser ? (
                  <div>
                    <div className="pb-3 border-b border-black/5">
                      <div className="text-sm font-bold text-brand-primary">{currentUser.name}</div>
                      <div className="text-[10px] text-brand-secondary">{currentUser.email}</div>
                      <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 bg-brand-accent/25 rounded text-[10px] font-bold text-brand-primary">
                        ⭐ {currentUser.points} Points
                      </div>
                    </div>
                    
                    <div className="py-2 flex flex-col gap-1">
                      <Link 
                        href="/account" 
                        onClick={() => setProfileOpen(false)}
                        className="w-full text-left py-2 px-2 hover:bg-brand-light rounded-lg text-xs font-semibold text-brand-primary flex items-center justify-between"
                      >
                        My Account
                        <ArrowRight size={12} />
                      </Link>
                      
                      {currentUser.role === 'admin' ? (
                        <Link 
                          href="/admin" 
                          onClick={() => setProfileOpen(false)}
                          className="w-full text-left py-2 px-2 bg-brand-accent-dark hover:bg-brand-primary hover:text-brand-accent-dark transition-colors rounded-lg text-xs font-bold text-brand-accent flex items-center gap-2"
                        >
                          <ShieldAlert size={14} />
                          Admin Panel
                        </Link>
                      ) : (
                        <button 
                          onClick={() => {
                            loginAs('admin');
                            setProfileOpen(false);
                            router.push('/admin');
                          }}
                          className="w-full text-left py-2 px-2 hover:bg-brand-light rounded-lg text-xs font-semibold text-brand-primary flex items-center gap-2"
                        >
                          <ShieldAlert size={14} />
                          Switch to Admin Mode
                        </button>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        router.push('/');
                      }}
                      className="w-full text-left py-2.5 px-2 border-t border-black/5 text-xs font-semibold text-brand-error flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-xs text-brand-secondary mb-3">Please sign in to explore full features.</p>
                    <button 
                      onClick={() => {
                        loginAs('user');
                        setProfileOpen(false);
                      }}
                      className="w-full py-2 bg-brand-primary text-brand-accent text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-accent hover:text-brand-primary transition-colors"
                    >
                      Login Simulation
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full hover:bg-brand-light transition-colors text-brand-primary md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[80px] bg-white z-40 p-6 flex flex-col gap-6 md:hidden shadow-premium">
          <nav className="flex flex-col gap-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-primary">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              Home
            </Link>
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              Shop
            </Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              Services
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              About
            </Link>
            <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              Gallery
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-secondary py-2 border-b border-black/5">
              Contact
            </Link>
          </nav>
          
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              router.push('/shop');
            }}
            className="w-full py-3 bg-brand-accent-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center"
          >
            Shop Now
          </button>
        </div>
      )}
    </header>
  );
};
