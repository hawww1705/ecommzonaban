'use client';

import React, { useState } from 'react';
import { useApp, Product } from '@/context/AppContext';
import { Layers, AlertTriangle, ArrowUpRight, PlusCircle, Check } from 'lucide-react';

interface RestockLog {
  id: string;
  productName: string;
  qtyAdded: number;
  date: string;
}

export default function AdminInventoryPage() {
  const { products, editProduct } = useApp();
  const [restockLogs, setRestockLogs] = useState<RestockLog[]>([
    { id: 'log-1', productName: 'Velg Rossi CNC Vespa Sprint R12', qtyAdded: 5, date: '2026-07-16 11:30' },
    { id: 'log-2', productName: 'Pirelli Diablo Rosso Corsa II', qtyAdded: 10, date: '2026-07-15 14:00' }
  ]);
  const [filterLowStock, setFilterLowStock] = useState(false);

  const lowStockThreshold = 5;

  const handleRestock = (prod: Product, qty: number) => {
    editProduct({
      ...prod,
      stock: prod.stock + qty
    });

    const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newLog: RestockLog = {
      id: 'log-' + Math.random().toString(36).substr(2, 9),
      productName: prod.name,
      qtyAdded: qty,
      date: dateStr
    };
    setRestockLogs([newLog, ...restockLogs]);
  };

  const inventoryProducts = filterLowStock 
    ? products.filter(p => p.stock <= lowStockThreshold)
    : products;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT COLUMN: Realtime Stock list */}
      <div className="lg:col-span-2 bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-4">
          <div>
            <h2 className="font-heading font-bold text-base text-brand-primary">Stock Inventory Levels</h2>
            <span className="text-[10px] text-brand-secondary font-semibold">Monitor and restock motor tires and wheels in real-time.</span>
          </div>

          {/* Toggle filter low stock */}
          <button
            onClick={() => setFilterLowStock(!filterLowStock)}
            className={`px-4 py-2 border rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              filterLowStock 
                ? 'bg-brand-error text-white border-brand-error' 
                : 'bg-brand-light border-black/5 text-brand-secondary hover:bg-white'
            }`}
          >
            <AlertTriangle size={14} /> Low Stock Only
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 text-[10px] font-bold text-brand-secondary uppercase tracking-wider pb-3">
                <th className="py-3 px-2">Product Name</th>
                <th className="py-3 px-2">Category</th>
                <th className="py-3 px-2">Current Stock</th>
                <th className="py-3 px-2 text-right">Quick Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {inventoryProducts.map(prod => {
                const isLow = prod.stock <= lowStockThreshold;
                return (
                  <tr key={prod.id} className="hover:bg-brand-light/50 transition-colors">
                    <td className="py-3.5 px-2 font-bold text-brand-primary">
                      <div>{prod.name}</div>
                      <span className="text-[9px] text-brand-secondary uppercase tracking-widest font-semibold">{prod.brand} • {prod.sizeText}</span>
                    </td>
                    <td className="py-3.5 px-2 uppercase text-[9px] font-bold text-brand-secondary">{prod.category}</td>
                    <td className="py-3.5 px-2">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-black ${
                        isLow ? 'bg-brand-error/15 text-brand-error' : 'bg-brand-light text-brand-primary'
                      }`}>
                        {prod.stock} units
                      </span>
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => handleRestock(prod, 10)}
                          className="px-2 py-1 bg-brand-light hover:bg-brand-accent transition-colors font-bold text-[9px] uppercase border rounded"
                        >
                          +10 units
                        </button>
                        <button
                          onClick={() => handleRestock(prod, 25)}
                          className="px-2 py-1 bg-brand-accent-dark text-white hover:bg-brand-primary transition-colors font-bold text-[9px] uppercase rounded"
                        >
                          +25 units
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* RIGHT COLUMN: Restock logs history */}
      <div className="bg-white border border-black/5 p-6 rounded-[28px] shadow-premium flex flex-col gap-6 h-fit">
        <div className="border-b border-black/5 pb-4">
          <h2 className="font-heading font-bold text-xs uppercase tracking-wider text-brand-primary">Restock Ledger History</h2>
          <span className="text-[9px] text-brand-secondary font-semibold mt-0.5 block">Logs of inventory replenishment actions.</span>
        </div>

        <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
          {restockLogs.map(log => (
            <div 
              key={log.id} 
              className="p-3.5 bg-brand-light border border-black/5 rounded-2xl flex items-start gap-3"
            >
              <div className="p-2 bg-brand-success/15 text-brand-success rounded-lg flex-shrink-0">
                <Check size={14} />
              </div>
              <div className="text-xs">
                <div className="font-bold text-brand-primary">Restocked +{log.qtyAdded} units</div>
                <div className="font-semibold text-brand-secondary text-[10px] mt-0.5 truncate max-w-[170px]">{log.productName}</div>
                <span className="text-[9px] text-brand-secondary font-semibold mt-1 block">📅 {log.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
