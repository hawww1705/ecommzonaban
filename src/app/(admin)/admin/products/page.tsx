'use client';

import React, { useState } from 'react';
import { useApp, Product } from '@/context/AppContext';
import { Plus, Edit3, Trash2, Search, X, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminProductsPage() {
  const { products, addProduct, editProduct, deleteProduct } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Maxxis');
  const [category, setCategory] = useState('matic');
  const [size, setSize] = useState('R14');
  const [sizeText, setSizeText] = useState('110/80 - R14');
  const [price, setPrice] = useState(300000);
  const [discount, setDiscount] = useState(0);
  const [stock, setStock] = useState(10);
  const [description, setDescription] = useState('');
  const [compatibility, setCompatibility] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=600&q=80');

  // Filtered Products List
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Trigger modal for addition
  const handleOpenAdd = () => {
    setModalMode('add');
    setSelectedProductId(null);
    setName('');
    setBrand('Maxxis');
    setCategory('matic');
    setSize('R14');
    setSizeText('110/80 - R14');
    setPrice(300000);
    setDiscount(0);
    setStock(15);
    setDescription('');
    setCompatibility('');
    setImage('https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=600&q=80');
    setModalOpen(true);
  };

  // Trigger modal for editing
  const handleOpenEdit = (prod: Product) => {
    setModalMode('edit');
    setSelectedProductId(prod.id);
    setName(prod.name);
    setBrand(prod.brand);
    setCategory(prod.category);
    setSize(prod.size);
    setSizeText(prod.sizeText);
    setPrice(prod.price);
    setDiscount(prod.discount);
    setStock(prod.stock);
    setDescription(prod.description);
    setCompatibility(prod.compatibility);
    setImage(prod.image);
    setModalOpen(true);
  };

  // Submit Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !compatibility) return;

    if (modalMode === 'add') {
      addProduct({
        name,
        brand,
        category,
        size,
        sizeText,
        price: Number(price),
        discount: Number(discount),
        stock: Number(stock),
        description,
        compatibility,
        image,
        isTubeless: true // default
      });
    } else if (modalMode === 'edit' && selectedProductId) {
      // Find rating/reviews of current product to avoid wiping
      const current = products.find(p => p.id === selectedProductId);
      editProduct({
        id: selectedProductId,
        name,
        brand,
        category,
        size,
        sizeText,
        price: Number(price),
        discount: Number(discount),
        stock: Number(stock),
        description,
        compatibility,
        image,
        rating: current?.rating || 5.0,
        numReviews: current?.numReviews || 0,
        reviews: current?.reviews || [],
        isTubeless: true
      });
    }

    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h1 className="font-heading font-bold text-2xl text-brand-primary">Product Inventory Management</h1>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 bg-brand-accent-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-primary hover:text-brand-accent transition-colors flex items-center gap-2 shadow-premium w-fit"
        >
          <Plus size={16} /> Add New Product
        </button>
      </div>

      {/* Control Search Bar */}
      <div className="bg-white border border-black/5 p-4 rounded-2xl shadow-premium flex items-center w-full max-w-md">
        <Search size={14} className="text-brand-secondary mr-2" />
        <input
          type="text"
          placeholder="Filter inventory by name, brand, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent border-0 outline-none text-xs text-brand-primary"
        />
      </div>

      {/* Inventory Table List */}
      <div className="bg-white border border-black/5 rounded-[28px] shadow-premium p-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 text-[10px] font-bold text-brand-secondary uppercase tracking-wider pb-3">
                <th className="py-3 px-2">Image</th>
                <th className="py-3 px-2">Brand & Model</th>
                <th className="py-3 px-2">Category</th>
                <th className="py-3 px-2">Size</th>
                <th className="py-3 px-2">Price Tag</th>
                <th className="py-3 px-2">Discount</th>
                <th className="py-3 px-2">Stock Level</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {filteredProducts.map(prod => (
                <tr key={prod.id} className="hover:bg-brand-light/40 transition-colors">
                  <td className="py-3 px-2">
                    <div className="w-10 h-10 bg-brand-light rounded-lg overflow-hidden flex items-center justify-center p-1 border">
                      <img src={prod.image} alt={prod.name} className="max-h-full max-w-full object-contain" />
                    </div>
                  </td>
                  <td className="py-3 px-2 font-bold text-brand-primary">
                    <div>{prod.name}</div>
                    <span className="text-[9px] text-brand-secondary uppercase tracking-widest font-semibold">{prod.brand}</span>
                  </td>
                  <td className="py-3 px-2 uppercase text-[9px] font-bold text-brand-secondary">{prod.category}</td>
                  <td className="py-3 px-2 font-semibold text-brand-secondary">{prod.sizeText}</td>
                  <td className="py-3 px-2 font-bold text-brand-primary">Rp {prod.price.toLocaleString()}</td>
                  <td className="py-3 px-2 text-brand-error font-bold">{prod.discount}%</td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      prod.stock <= 5 ? 'bg-brand-error/15 text-brand-error' : 'bg-brand-light text-brand-primary'
                    }`}>
                      {prod.stock} left
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenEdit(prod)}
                        className="p-2 hover:bg-brand-light rounded-lg text-brand-primary transition-colors"
                        aria-label="Edit product"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => deleteProduct(prod.id)}
                        className="p-2 hover:bg-brand-error/10 text-brand-error rounded-lg transition-colors"
                        aria-label="Delete product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD/EDIT INLINE MODAL WINDOW */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border rounded-[30px] shadow-premium p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-black/5 pb-4 mb-6">
              <h2 className="font-heading font-bold text-lg text-brand-primary">
                {modalMode === 'add' ? 'Add New Product Option' : 'Edit Product Specifications'}
              </h2>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-2 hover:bg-brand-light rounded-full text-brand-secondary hover:text-brand-primary"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-xs text-brand-primary font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Product Name</label>
                  <input 
                    type="text" 
                    required 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="e.g. Maxxis Victra S98" 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Brand</label>
                  <select 
                    value={brand} 
                    onChange={(e) => setBrand(e.target.value)} 
                    className="px-4 py-3 bg-brand-light border border-black/5 rounded-xl text-xs"
                  >
                    <option value="Maxxis">Maxxis</option>
                    <option value="Pirelli">Pirelli</option>
                    <option value="Michelin">Michelin</option>
                    <option value="FDR">FDR</option>
                    <option value="IRC">IRC</option>
                    <option value="Zeneos">Zeneos</option>
                    <option value="Corsa">Corsa</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Category</label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)} 
                    className="px-4 py-3 bg-brand-light border border-black/5 rounded-xl text-xs"
                  >
                    <option value="matic">Matic Scooter</option>
                    <option value="sport">Sport Radial</option>
                    <option value="underbone">Bebek Underbone</option>
                    <option value="trail">Adventure / Trail</option>
                    <option value="wheels">Wheels & Rims</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Rim Diameter</label>
                  <input 
                    type="text" 
                    required 
                    value={size} 
                    onChange={(e) => setSize(e.target.value)} 
                    placeholder="e.g. R14" 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Size Dimensions</label>
                  <input 
                    type="text" 
                    required 
                    value={sizeText} 
                    onChange={(e) => setSizeText(e.target.value)} 
                    placeholder="e.g. 110/80 - R14" 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Price (Rp)</label>
                  <input 
                    type="number" 
                    required 
                    value={price} 
                    onChange={(e) => setPrice(Number(e.target.value))} 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Discount (%)</label>
                  <input 
                    type="number" 
                    value={discount} 
                    onChange={(e) => setDiscount(Number(e.target.value))} 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-brand-secondary uppercase">Stock Level</label>
                  <input 
                    type="number" 
                    value={stock} 
                    onChange={(e) => setStock(Number(e.target.value))} 
                    className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">Description</label>
                <textarea 
                  rows={3} 
                  required 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="Deskripsi tapak ban, tipe compound, dll..."
                  className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none resize-none" 
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">Compatible Motorcycles (Comma Separated)</label>
                <input 
                  type="text" 
                  required 
                  value={compatibility} 
                  onChange={(e) => setCompatibility(e.target.value)} 
                  placeholder="e.g. Honda Vario 150, Yamaha Aerox, NMAX" 
                  className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">Image Link</label>
                <input 
                  type="text" 
                  required 
                  value={image} 
                  onChange={(e) => setImage(e.target.value)} 
                  className="px-4 py-3 bg-brand-light border-0 rounded-xl text-xs focus:outline-none" 
                />
              </div>

              <button
                type="submit"
                className="py-4 bg-brand-accent-dark text-white rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-brand-primary hover:text-brand-accent-dark transition-all mt-4 text-center flex items-center justify-center gap-1.5"
              >
                <Check size={14} /> Submit Details
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
