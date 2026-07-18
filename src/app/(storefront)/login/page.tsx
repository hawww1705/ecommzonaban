'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Lock, Mail, ShieldAlert, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const { login, currentUser } = useApp();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    if (!email || !password) {
      setErrorMsg('Harap masukkan email dan password.');
      return;
    }

    setLoading(true);

    // Simulated short network delay
    setTimeout(() => {
      setLoading(false);
      const res = login(email, password);
      
      if (res.success) {
        setSuccessMsg('Login berhasil! Mengalihkan...');
        
        // Redirect based on role
        setTimeout(() => {
          if (email.toLowerCase().trim() === 'admin@zonaban.com') {
            router.push('/admin');
          } else {
            router.push('/');
          }
        }, 1000);
      } else {
        setErrorMsg(res.error || 'Login gagal.');
      }
    }, 1200);
  };

  return (
    <div className="bg-brand-light min-h-[80vh] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md flex flex-col gap-6">
        
        {/* Form Container */}
        <div className="bg-white border border-black/5 p-6 sm:p-8 rounded-[30px] shadow-premium flex flex-col gap-6">
          <div className="text-center flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest">Authentication Portal</span>
            <h1 className="font-heading font-black text-2xl text-brand-primary">Sign In to Your Account</h1>
            <p className="text-[11px] text-brand-secondary">Masukkan email dan password untuk berbelanja atau mengelola toko.</p>
          </div>

          {/* Success / Error Alerts */}
          {errorMsg && (
            <div className="bg-brand-error/10 border border-brand-error/20 p-3.5 rounded-xl text-brand-error text-xs font-semibold flex items-center gap-2">
              <ShieldAlert size={16} className="flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-brand-success/15 border border-brand-success/20 p-3.5 rounded-xl text-brand-success text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 size={16} className="flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4 text-xs text-brand-primary font-semibold">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-brand-secondary uppercase">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zonaban.com atau customer@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-brand-light border-0 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary"
                />
                <Mail size={14} className="absolute left-3.5 top-3.5 text-brand-secondary" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-brand-secondary uppercase">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-brand-light border-0 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary"
                />
                <Lock size={14} className="absolute left-3.5 top-3.5 text-brand-secondary" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-3 text-center flex items-center justify-center gap-1.5 shadow-premium"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sandbox Help Credentials Card */}
        <div className="bg-white/80 border border-black/5 p-5 rounded-2xl text-[11px] text-brand-secondary leading-relaxed font-semibold">
          <span className="text-[9px] font-bold text-brand-primary uppercase tracking-widest block mb-2">🔑 Sandbox Test Accounts</span>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between border-b pb-1">
              <span>👨‍💼 <strong>Admin Dashboard access</strong></span>
              <span className="text-brand-primary font-bold">admin@zonaban.com / admin123</span>
            </div>
            <div className="flex justify-between border-b pb-1">
              <span>🛒 <strong>Customer Storefront</strong></span>
              <span className="text-brand-primary font-bold">hizkia@example.com / customer123</span>
            </div>
            <div>
              <span>💡 Anda juga dapat mengetik email apa saja dengan password <strong>"customer123"</strong> untuk mensimulasikan registrasi akun pembeli baru!</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
