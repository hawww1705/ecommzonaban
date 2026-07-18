'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { DollarSign, ClipboardCheck, Users, AlertTriangle, ArrowUpRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { orders, products, updateOrderStatus } = useApp();

  // 1. Calculate Dashboard Metrics
  const grossRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const lowStockCount = products.filter(p => p.stock <= 5).length;
  
  // Calculate unique customers count in orders list
  const uniqueCustomers = Array.from(new Set(orders.map(o => o.customerName))).length;

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      
      {/* 1. STATS METRICS WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Gross Revenue widget */}
        <div className="bg-white border border-black/5 p-6 rounded-[22px] shadow-premium flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Gross Revenue</span>
            <span className="text-xl font-heading font-black text-brand-primary">Rp {grossRevenue.toLocaleString()}</span>
          </div>
          <div className="p-3 bg-brand-success/15 text-brand-success rounded-xl">
            <DollarSign size={20} />
          </div>
        </div>

        {/* Total Orders widget */}
        <div className="bg-white border border-black/5 p-6 rounded-[22px] shadow-premium flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Total Orders</span>
            <span className="text-xl font-heading font-black text-brand-primary">{orders.length}</span>
          </div>
          <div className="p-3 bg-brand-accent/25 text-brand-primary rounded-xl">
            <ClipboardCheck size={20} />
          </div>
        </div>

        {/* Low Stock Alert widget */}
        <div className="bg-white border border-black/5 p-6 rounded-[22px] shadow-premium flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Low Stock Alerts</span>
            <span className="text-xl font-heading font-black text-brand-primary">{lowStockCount} items</span>
          </div>
          <div className={`p-3 rounded-xl ${lowStockCount > 0 ? 'bg-brand-error/15 text-brand-error' : 'bg-brand-light text-brand-secondary'}`}>
            <AlertTriangle size={20} />
          </div>
        </div>

        {/* Active Customers widget */}
        <div className="bg-white border border-black/5 p-6 rounded-[22px] shadow-premium flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Active Clients</span>
            <span className="text-xl font-heading font-black text-brand-primary">{uniqueCustomers} Riders</span>
          </div>
          <div className="p-3 bg-brand-light text-brand-primary rounded-xl">
            <Users size={20} />
          </div>
        </div>

      </div>

      {/* 2. ANALYTICS CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue line chart widget */}
        <div className="lg:col-span-2 bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-black/5 pb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-brand-accent-dark" />
              <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Monthly Sales Overview</span>
            </div>
            <span className="text-[9px] font-bold text-brand-success bg-brand-success/15 px-2 py-0.5 rounded">+12.4% MoM</span>
          </div>
          
          {/* Custom SVG Line Chart */}
          <div className="h-60 w-full relative flex items-end pt-4">
            <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffd500" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ffd500" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f1f1" strokeWidth="1" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f1f1" strokeWidth="1" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f1f1" strokeWidth="1" />
              
              {/* Line path */}
              <path 
                d="M 10 180 Q 90 140 180 160 T 300 80 T 400 90 T 490 30" 
                fill="none" 
                stroke="#1b1b1b" 
                strokeWidth="3.5" 
                strokeLinecap="round"
              />
              
              {/* Gradient fill underneath the line */}
              <path 
                d="M 10 180 Q 90 140 180 160 T 300 80 T 400 90 T 490 30 L 490 200 L 10 200 Z" 
                fill="url(#chartGradient)"
              />
              
              {/* Markers */}
              <circle cx="10" cy="180" r="4.5" fill="#1b1b1b" />
              <circle cx="180" cy="160" r="4.5" fill="#1b1b1b" />
              <circle cx="300" cy="80" r="4.5" fill="#ffd500" stroke="#1b1b1b" strokeWidth="2" />
              <circle cx="490" cy="30" r="5" fill="#1b1b1b" />
            </svg>
            
            {/* Axis labels */}
            <div className="absolute bottom-0 left-0 w-full flex justify-between px-1 text-[9px] text-brand-secondary font-black uppercase tracking-wider pt-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>

        {/* Category bar chart widget */}
        <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-4">
          <div className="border-b border-black/5 pb-4">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Sales by Category</span>
          </div>

          <div className="flex flex-col gap-4 justify-center h-60 text-xs">
            {[
              { cat: 'Matic (Scooter)', pct: 55, count: '124 sold', color: 'bg-brand-accent' },
              { cat: 'Sport Radial', pct: 25, count: '56 sold', color: 'bg-brand-accent-dark' },
              { cat: 'Underbone (Bebek)', pct: 12, count: '27 sold', color: 'bg-[#666666]' },
              { cat: 'Trail / Adventure', pct: 8, count: '18 sold', color: 'bg-[#b0b0b0]' }
            ].map(item => (
              <div key={item.cat} className="flex flex-col gap-1.5">
                <div className="flex justify-between font-bold text-[10px] text-brand-primary">
                  <span>{item.cat}</span>
                  <span>{item.pct}% ({item.count})</span>
                </div>
                <div className="w-full h-2 bg-brand-light rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. RECENT ORDERS GRID */}
      <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-black/5 pb-4">
          <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Recent Transaction Logs</span>
          <Link href="/admin/orders" className="text-[10px] font-bold text-brand-primary uppercase hover:underline flex items-center gap-1">
            View All Orders <ArrowUpRight size={12} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 text-[10px] font-bold text-brand-secondary uppercase tracking-wider pb-3">
                <th className="py-3 px-2">Order ID</th>
                <th className="py-3 px-2">Customer</th>
                <th className="py-3 px-2">Motorcycle</th>
                <th className="py-3 px-2">Total Paid</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Pipeline Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {recentOrders.map(ord => (
                <tr key={ord.id} className="hover:bg-brand-light/50 transition-colors">
                  <td className="py-4 px-2 font-bold text-brand-primary">{ord.id}</td>
                  <td className="py-4 px-2">{ord.customerName}</td>
                  <td className="py-4 px-2 font-semibold text-brand-secondary">{ord.vehicle}</td>
                  <td className="py-4 px-2 font-bold text-brand-primary">Rp {ord.total.toLocaleString()}</td>
                  <td className="py-4 px-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                      ord.status === 'Completed' ? 'bg-brand-success/15 text-brand-success' :
                      ord.status === 'Cancelled' ? 'bg-brand-error/15 text-brand-error' :
                      'bg-brand-warning/15 text-brand-warning'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right">
                    <div className="flex justify-end gap-1.5">
                      {ord.status === 'Paid' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Packing')}
                          className="px-2 py-1 bg-brand-accent text-brand-primary font-bold text-[9px] uppercase rounded hover:bg-brand-primary hover:text-white transition-colors"
                        >
                          Process Pack
                        </button>
                      )}
                      {ord.status === 'Packing' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Shipping')}
                          className="px-2 py-1 bg-brand-accent text-brand-primary font-bold text-[9px] uppercase rounded hover:bg-brand-primary hover:text-white transition-colors"
                        >
                          Ship Out
                        </button>
                      )}
                      {ord.status === 'Shipping' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'Completed')}
                          className="px-2 py-1 bg-brand-success text-white font-bold text-[9px] uppercase rounded hover:bg-brand-accent-dark transition-colors"
                        >
                          Deliver
                        </button>
                      )}
                      <span className="text-[10px] text-brand-secondary font-semibold italic">
                        {ord.status === 'Completed' && 'Delivered successfully'}
                        {ord.status === 'Cancelled' && 'Cancelled order'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
