'use client';

import React, { useState } from 'react';
import { useApp, Order } from '@/context/AppContext';
import { Package, Truck, CheckCircle2, ShoppingBag, Eye, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleUpdateStatus = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
    
    // Update local modal display details if open
    if (selectedOrder && selectedOrder.id === orderId) {
      const updated = orders.find(o => o.id === orderId);
      if (updated) {
        setSelectedOrder({
          ...updated,
          status // assign current status
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header */}
      <div>
        <h1 className="font-heading font-bold text-2xl text-brand-primary">Order Pipeline Tracking</h1>
        <p className="text-xs text-brand-secondary mt-1">Manage, package, ship, and deliver incoming orders from the digital storefront.</p>
      </div>

      {/* Grid listing */}
      <div className="bg-white border border-black/5 rounded-[28px] shadow-premium p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 text-[10px] font-bold text-brand-secondary uppercase tracking-wider pb-3">
                <th className="py-3 px-2">Order ID</th>
                <th className="py-3 px-2">Customer Profile</th>
                <th className="py-3 px-2">Delivery Service</th>
                <th className="py-3 px-2">Order Items</th>
                <th className="py-3 px-2">Total Paid</th>
                <th className="py-3 px-2">Pipeline Status</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {orders.map(ord => (
                <tr key={ord.id} className="hover:bg-brand-light/40 transition-colors">
                  <td className="py-4 px-2 font-bold text-brand-primary">{ord.id}</td>
                  <td className="py-4 px-2 font-semibold">
                    <div>{ord.customerName}</div>
                    <span className="text-[10px] text-brand-secondary">{ord.customerPhone}</span>
                  </td>
                  <td className="py-4 px-2">
                    <div>{ord.courier}</div>
                    <span className="text-[9px] text-brand-secondary">{ord.service}</span>
                  </td>
                  <td className="py-4 px-2 font-medium">
                    {ord.items.map((item, idx) => (
                      <div key={idx}>{item.product.name} (x{item.quantity})</div>
                    ))}
                  </td>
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
                    <div className="flex justify-end items-center gap-1.5">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="p-2 hover:bg-brand-light rounded-lg text-brand-primary"
                        aria-label="View Details"
                      >
                        <Eye size={14} />
                      </button>

                      {/* Process Order CTA */}
                      {ord.status === 'Paid' && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, 'Packing')}
                          className="px-2.5 py-1.5 bg-brand-accent text-brand-primary font-bold text-[9px] uppercase rounded-lg hover:bg-brand-primary hover:text-white transition-colors"
                        >
                          Pack Order
                        </button>
                      )}
                      {ord.status === 'Packing' && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, 'Shipping')}
                          className="px-2.5 py-1.5 bg-brand-accent text-brand-primary font-bold text-[9px] uppercase rounded-lg hover:bg-brand-primary hover:text-white transition-colors"
                        >
                          Ship Out
                        </button>
                      )}
                      {ord.status === 'Shipping' && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, 'Completed')}
                          className="px-2.5 py-1.5 bg-brand-success text-white font-bold text-[9px] uppercase rounded-lg hover:bg-brand-accent-dark transition-colors"
                        >
                          Deliver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL OVERVIEW */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border rounded-[30px] p-6 sm:p-8 w-full max-w-lg shadow-premium"
          >
            <div className="flex justify-between items-center border-b border-black/5 pb-4 mb-6">
              <h2 className="font-heading font-bold text-base text-brand-primary">Order Overview Details</h2>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-brand-light rounded-full text-brand-secondary hover:text-brand-primary"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-xs font-semibold text-brand-primary">
              <div className="flex justify-between border-b pb-2">
                <span className="text-brand-secondary">Order ID:</span>
                <span>{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-secondary">Customer:</span>
                <span>{selectedOrder.customerName} ({selectedOrder.customerPhone})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-secondary">Motorcycle:</span>
                <span>{selectedOrder.vehicle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-secondary">Service Details:</span>
                <span>{selectedOrder.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-secondary">Paid Method:</span>
                <span>{selectedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-brand-secondary">Shipping Address:</span>
                <span className="text-right max-w-[250px] truncate">{selectedOrder.address}</span>
              </div>

              {/* Items List */}
              <div className="flex flex-col gap-2 border-b pb-3 mt-1">
                <span className="text-[10px] text-brand-secondary uppercase">Order Items list</span>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs font-bold text-brand-primary">
                    <span>{item.product.name} (x{item.quantity})</span>
                    <span>Rp {(item.quantity * item.product.price * (1 - item.product.discount/100)).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between font-black text-sm">
                <span>Total Amount:</span>
                <span>Rp {selectedOrder.total.toLocaleString()}</span>
              </div>

              {/* Action Pipeline processing controls */}
              <div className="mt-4 pt-4 border-t flex gap-2">
                {selectedOrder.status === 'Paid' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'Packing')}
                    className="w-full py-3 bg-brand-accent-dark text-white rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-1.5"
                  >
                    <Package size={14} /> Process Package packing
                  </button>
                )}
                {selectedOrder.status === 'Packing' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'Shipping')}
                    className="w-full py-3 bg-brand-accent-dark text-white rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-1.5"
                  >
                    <Truck size={14} /> Dispatch shipment Courier
                  </button>
                )}
                {selectedOrder.status === 'Shipping' && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'Completed')}
                    className="w-full py-3 bg-brand-success text-white rounded-xl font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 size={14} /> Confirm Delivery arrival
                  </button>
                )}
                <button 
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'Cancelled')}
                  className="px-4 py-3 border border-brand-error text-brand-error rounded-xl font-bold uppercase tracking-wider text-[10px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
