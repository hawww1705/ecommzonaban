'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { LayoutDashboard, ShoppingBag, ShoppingCart, ShieldAlert, LogOut, ArrowLeft, Layers } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, loginAs } = useApp();

  // Redirect to Login if not logged in as admin
  React.useEffect(() => {
    if (currentUser === null || (currentUser && currentUser.role !== 'admin')) {
      router.push('/login');
    }
  }, [currentUser, router]);

  // Prevent rendering if not authorized admin
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-screen bg-brand-light flex flex-col items-center justify-center gap-4 text-xs font-semibold text-brand-primary">
        <span className="animate-spin rounded-full h-5 w-5 border-2 border-brand-primary border-t-transparent"></span>
        <span>Checking authorization credentials...</span>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-brand-light">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-brand-accent-dark text-white flex flex-col justify-between p-6 flex-shrink-0">
        <div className="flex flex-col gap-8">
          
          {/* Admin Header Logo */}
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-brand-accent text-brand-primary rounded-xl font-bold font-heading text-sm">ZB</span>
            <div className="flex flex-col">
              <span className="font-heading font-black text-sm tracking-wider">ZONA BAN</span>
              <span className="text-[9px] text-brand-secondary font-bold uppercase tracking-widest">Admin Control</span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wider text-brand-secondary">
            {[
              { href: '/admin', name: 'Dashboard Analytics', icon: LayoutDashboard },
              { href: '/admin/products', name: 'Product Management', icon: ShoppingBag },
              { href: '/admin/orders', name: 'Order Pipelines', icon: ShoppingCart },
              { href: '/admin/inventory', name: 'Inventory & Stock', icon: Layers }
            ].map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all ${
                    active 
                      ? 'bg-white/10 text-white font-black shadow-inner border-l-4 border-brand-accent' 
                      : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <link.icon size={16} className={active ? 'text-brand-accent' : ''} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Switch button */}
        <div className="flex flex-col gap-3 pt-6 border-t border-white/5">
          <button
            onClick={() => {
              loginAs('user'); // revert to regular user
              router.push('/');
            }}
            className="w-full py-3 bg-brand-accent hover:bg-white text-brand-primary transition-colors rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <ArrowLeft size={12} />
            Storefront
          </button>
        </div>

      </aside>

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-grow flex flex-col min-w-0">
        
        {/* Admin Header Bar */}
        <header className="bg-white border-b border-black/5 py-4 px-8 flex justify-between items-center flex-shrink-0">
          <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-secondary">
            Control Center Hub
          </h2>
          {currentUser && (
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-success animate-pulse"></span>
              <span className="text-xs font-bold text-brand-primary">{currentUser.name}</span>
              <span className="text-[9px] bg-brand-accent-dark text-brand-accent font-black uppercase tracking-widest px-2 py-0.5 rounded">
                {currentUser.role}
              </span>
            </div>
          )}
        </header>

        {/* Content detail layout */}
        <div className="flex-grow p-8 overflow-y-auto">
          {children}
        </div>

      </main>

    </div>
  );
}
