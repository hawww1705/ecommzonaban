'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// --- INTERFACES ---
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string; // matic, sport, underbone, trail, wheels, accessories
  size: string;     // R12, R13, R14, R17, R18, R19, R21
  sizeText: string; // e.g. "110/80 - 14"
  price: number;
  discount: number; // e.g. 10 for 10%
  rating: number;
  numReviews: number;
  isTubeless: boolean;
  description: string;
  compatibility: string; // comma-separated e.g. "Honda Vario, Yamaha NMAX"
  image: string;
  stock: number;
  reviews?: Review[];
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  helpfulCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface TrackingStep {
  status: string;
  time: string;
  done: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  vehicle: string;
  service: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  discountAmount: number;
  total: number;
  paymentMethod: string; // QRIS, Virtual Account, Credit Card, COD
  status: 'Pending' | 'Paid' | 'Packing' | 'Shipping' | 'Completed' | 'Cancelled';
  address: string;
  courier: string; // JNE, J&T, SiCepat, AnterAja, POS Indonesia
  trackingTimeline: TrackingStep[];
  pointsEarned: number;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  points: number;
  address: string;
  role: 'user' | 'admin';
}

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  orders: Order[];
  currentUser: UserProfile | null;
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'numReviews'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'status' | 'trackingTimeline' | 'pointsEarned' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  loginAs: (role: 'user' | 'admin') => void;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- INITIAL MOCK PRODUCTS ---
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Maxxis Victra S98 ST',
    brand: 'Maxxis',
    category: 'matic',
    size: 'R14',
    sizeText: '140/70 - R14',
    price: 495000,
    discount: 10,
    rating: 4.8,
    numReviews: 124,
    isTubeless: true,
    description: 'Ban matic sport premium dual-compound dengan cengkeraman luar biasa di trek basah maupun kering. Konstruksi radial memberikan kestabilan tinggi saat menikung tajam.',
    compatibility: 'Yamaha Aerox, Honda ADV 160, Yamaha Lexi',
    image: 'https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=600&q=80',
    stock: 24,
    reviews: [
      { id: 'r1', customerName: 'Rian Hidayat', rating: 5, comment: 'Grip basahnya mantap bgt, buat mereng-mereng di jalan basah ga licin. Rekomen untuk Aerox belakang!', date: '2026-07-10', verified: true, helpfulCount: 12 }
    ]
  },
  {
    id: 'm2',
    name: 'Pirelli Angel Scooter',
    brand: 'Pirelli',
    category: 'matic',
    size: 'R14',
    sizeText: '90/90 - R14',
    price: 360000,
    discount: 5,
    rating: 4.9,
    numReviews: 242,
    isTubeless: true,
    description: 'Kenyamanan berkendara perkotaan maksimum dengan ketahanan aus tinggi. Memiliki struktur peredam getaran stang yang sangat andal dan alur tapak pembuang air kelas dunia.',
    compatibility: 'Honda Vario 125, Honda Beat, Yamaha Mio',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80',
    stock: 45,
    reviews: [
      { id: 'r2', customerName: 'Agus Salim', rating: 5, comment: 'Sangat empuk dipakainya, stang motor jadi ga terlalu getar kalo lewat aspal kasar.', date: '2026-07-12', verified: true, helpfulCount: 8 }
    ]
  },
  {
    id: 'm3',
    name: 'Michelin City Grip 2',
    brand: 'Michelin',
    category: 'matic',
    size: 'R13',
    sizeText: '130/70 - R13',
    price: 645000,
    discount: 0,
    rating: 4.7,
    numReviews: 89,
    isTubeless: true,
    description: 'Pilihan ban utama bagi skutik bongsor premium. Didesain dengan alur tapak hi-tech untuk memecah lapisan air di jalan raya secara cepat guna menghindari gejala aquaplaning.',
    compatibility: 'Yamaha NMAX (Belakang), Honda PCX 160 (Belakang)',
    image: 'https://images.unsplash.com/photo-1613946069912-70b9f5e4277b?auto=format&fit=crop&w=600&q=80',
    stock: 12,
    reviews: [
      { id: 'r3', customerName: 'Ferry Setiawan', rating: 4, comment: 'Harga ga bohong. Dipasang di Nmax rasanya empuk bgt pas lewat polisi tidur.', date: '2026-07-05', verified: true, helpfulCount: 4 }
    ]
  },
  {
    id: 's1',
    name: 'Pirelli Diablo Rosso Corsa II',
    brand: 'Pirelli',
    category: 'sport',
    size: 'R17',
    sizeText: '110/70 - R17',
    price: 940000,
    discount: 15,
    rating: 4.9,
    numReviews: 180,
    isTubeless: true,
    description: 'Ban balap berkinerja tinggi untuk motor sport. Dilengkapi struktur soft compound di bagian bahu ban untuk grip menikung ekstrem (cornering) dan hard compound di tengah untuk keawetan.',
    compatibility: 'Kawasaki Ninja 250, Honda CBR250RR, Yamaha R25',
    image: 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=600&q=80',
    stock: 8,
    reviews: [
      { id: 'r4', customerName: 'Hendra Wijaya', rating: 5, comment: 'Ban balap terbaik yg legal dipakai di jalan raya. Cornering serasa nempel banget ke aspal.', date: '2026-07-14', verified: true, helpfulCount: 15 }
    ]
  },
  {
    id: 's2',
    name: 'Maxxis Extramaxx M6233',
    brand: 'Maxxis',
    category: 'sport',
    size: 'R17',
    sizeText: '130/70 - R17',
    price: 520000,
    discount: 8,
    rating: 4.6,
    numReviews: 76,
    isTubeless: true,
    description: 'Ban sport harian dengan ketahanan tinggi dan kembangan tapak menyilang yang agresif. Memberikan kestabilan kemudi tinggi saat dipacu di trek kecepatan tinggi.',
    compatibility: 'Yamaha Vixion, Honda CB150R, Suzuki Bandit 150',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80',
    stock: 18,
    reviews: []
  },
  {
    id: 'u1',
    name: 'IRC Fasti 2 (Semi Slick)',
    brand: 'IRC',
    category: 'underbone',
    size: 'R17',
    sizeText: '90/80 - R17',
    price: 395000,
    discount: 5,
    rating: 4.8,
    numReviews: 110,
    isTubeless: true,
    description: 'Ban semi-slick legendaris untuk kompetisi road race motor bebek maupun harian di lintasan kering. Memberikan transfer tenaga mesin ke aspal tanpa slip.',
    compatibility: 'Yamaha Jupiter MX, Honda Supra GTR, Suzuki Satria F150',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    reviews: []
  },
  {
    id: 't1',
    name: 'Pirelli Scorpion Rally STR',
    brand: 'Pirelli',
    category: 'trail',
    size: 'R19',
    sizeText: '110/80 - R19',
    price: 1850000,
    discount: 12,
    rating: 4.9,
    numReviews: 43,
    isTubeless: true,
    description: 'Ban dual-purpose premium untuk motor adventure besar. Memiliki blok kembangan kasar bergaya enduro dengan stabilitas radial jalan raya yang mengagumkan.',
    compatibility: 'Kawasaki Versys-X 250, Honda CRF250 Rally, Suzuki V-Strom 250',
    image: 'https://images.unsplash.com/photo-1558981852-416158090291?auto=format&fit=crop&w=600&q=80',
    stock: 5,
    reviews: []
  },
  {
    id: 'w1',
    name: 'Velg Racing RCB SP522 R17',
    brand: 'IRC',
    category: 'wheels',
    size: 'R17',
    sizeText: '1.60 x 17 & 1.85 x 17',
    price: 1950000,
    discount: 5,
    rating: 4.9,
    numReviews: 67,
    isTubeless: true,
    description: 'Velg cast wheel legendaris Racing Boy (RCB) palang 5 warna gold metalik. Ringan, kokoh, dan meningkatkan akselerasi motor berkat bobot putar roda yang berkurang.',
    compatibility: 'Yamaha Jupiter Z, Yamaha F1ZR, Honda Supra X 125',
    image: 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=600&q=80',
    stock: 6,
    reviews: []
  },
  {
    id: 'w2',
    name: 'Velg Rossi CNC Vespa Sprint R12',
    brand: 'Corsa',
    category: 'wheels',
    size: 'R12',
    sizeText: '3.00 x 12',
    price: 3200000,
    discount: 0,
    rating: 4.8,
    numReviews: 24,
    isTubeless: true,
    description: 'Velg forged alloy CNC custom khusus untuk modern Vespa. Finishing matte bronze mewah dengan kekuatan struktural jauh melampaui standar pabrikan.',
    compatibility: 'Vespa Sprint 150, Vespa Primavera 150',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=600&q=80',
    stock: 3,
    reviews: []
  }
];

// --- INITIAL MOCK ORDERS ---
const INITIAL_ORDERS: Order[] = [
  {
    id: 'ZBT-10042',
    customerName: 'Budi Hartono',
    customerPhone: '081234567890',
    vehicle: 'Kawasaki Ninja ZX-25R',
    service: 'Tire Replacement',
    items: [
      {
        product: INITIAL_PRODUCTS[3], // Pirelli Diablo Rosso Corsa II
        quantity: 1
      }
    ],
    subtotal: 940000,
    shippingCost: 35000,
    tax: 94000,
    discountAmount: 141000,
    total: 928000,
    paymentMethod: 'QRIS',
    status: 'Shipping',
    address: 'Jl. Pemuda No. 88, Pandansari, Semarang Tengah, Semarang, 50139',
    courier: 'JNE (Reguler)',
    trackingTimeline: [
      { status: 'Order Received', time: '2026-07-16 10:15 WIB', done: true },
      { status: 'Payment Completed', time: '2026-07-16 10:17 WIB', done: true },
      { status: 'Order Processed', time: '2026-07-16 13:00 WIB', done: true },
      { status: 'Packed & Ready', time: '2026-07-16 17:30 WIB', done: true },
      { status: 'Shipped (Receipt: JNE8829103)', time: '2026-07-17 09:00 WIB', done: true },
      { status: 'Delivered', time: '', done: false }
    ],
    pointsEarned: 928,
    createdAt: '2026-07-16T10:15:00.000Z'
  }
];

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // 1. Initial State Load (Sync from LocalStorage)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedProducts = localStorage.getItem('zb_products');
      const storedCart = localStorage.getItem('zb_cart');
      const storedWishlist = localStorage.getItem('zb_wishlist');
      const storedOrders = localStorage.getItem('zb_orders');
      const storedUser = localStorage.getItem('zb_user');

      if (storedProducts) setProducts(JSON.parse(storedProducts));
      else {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem('zb_products', JSON.stringify(INITIAL_PRODUCTS));
      }

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

      if (storedOrders) setOrders(JSON.parse(storedOrders));
      else {
        setOrders(INITIAL_ORDERS);
        localStorage.setItem('zb_orders', JSON.stringify(INITIAL_ORDERS));
      }

      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      } else {
        setCurrentUser(null);
      }
    }
  }, []);

  // Helpers to persist state changes
  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('zb_products', JSON.stringify(newProducts));
  };

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('zb_cart', JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: string[]) => {
    setWishlist(newWishlist);
    localStorage.setItem('zb_wishlist', JSON.stringify(newWishlist));
  };

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('zb_orders', JSON.stringify(newOrders));
  };

  const saveUser = (newProfile: UserProfile | null) => {
    setCurrentUser(newProfile);
    if (newProfile) {
      localStorage.setItem('zb_user', JSON.stringify(newProfile));
    } else {
      localStorage.removeItem('zb_user');
    }
  };

  // --- CRUD PRODUCT ACTIONS ---
  const addProduct = (newProd: Omit<Product, 'id' | 'rating' | 'numReviews'>) => {
    const product: Product = {
      ...newProd,
      id: 'p-' + Math.random().toString(36).substr(2, 9),
      rating: 5.0,
      numReviews: 0,
      reviews: []
    };
    saveProducts([...products, product]);
  };

  const editProduct = (updatedProd: Product) => {
    const updated = products.map(p => p.id === updatedProd.id ? updatedProd : p);
    saveProducts(updated);
  };

  const deleteProduct = (id: string) => {
    saveProducts(products.filter(p => p.id !== id));
  };

  // --- CART ACTIONS ---
  const addToCart = (product: Product, qty = 1) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      saveCart(cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + qty }
          : item
      ));
    } else {
      saveCart([...cart, { product, quantity: qty }]);
    }
  };

  const removeFromCart = (productId: string) => {
    saveCart(cart.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
    } else {
      saveCart(cart.map(item => 
        item.product.id === productId ? { ...item, quantity: qty } : item
      ));
    }
  };

  const clearCart = () => saveCart([]);

  // --- WISHLIST ACTION ---
  const toggleWishlist = (productId: string) => {
    const active = wishlist.includes(productId);
    if (active) {
      saveWishlist(wishlist.filter(id => id !== productId));
    } else {
      saveWishlist([...wishlist, productId]);
    }
  };

  // --- ORDER ACTIONS ---
  const placeOrder = (orderData: Omit<Order, 'id' | 'status' | 'trackingTimeline' | 'pointsEarned' | 'createdAt'>) => {
    const orderId = 'ZBT-' + Math.floor(10000 + Math.random() * 90000);
    const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    
    // Earn 1 point per 1000 IDR spent
    const pointsEarned = Math.floor(orderData.total / 1000);
    
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      status: 'Paid', // Pre-confirm payment for simulation
      pointsEarned,
      trackingTimeline: [
        { status: 'Order Received', time: `${dateStr} WIB`, done: true },
        { status: 'Payment Completed', time: `${dateStr} WIB`, done: true },
        { status: 'Order Processed', time: '', done: false },
        { status: 'Packed & Ready', time: '', done: false },
        { status: 'Shipped', time: '', done: false },
        { status: 'Delivered', time: '', done: false }
      ],
      createdAt: new Date().toISOString()
    };

    saveOrders([newOrder, ...orders]);
    clearCart();

    // Add points to user account
    if (currentUser) {
      saveUser({
        ...currentUser,
        points: currentUser.points + pointsEarned
      });
    }

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        // Update timeline status
        const timeline = ord.trackingTimeline.map(step => {
          if (step.status.startsWith(status) || (status === 'Shipping' && step.status.startsWith('Shipped'))) {
            return {
              ...step,
              time: `${dateStr} WIB`,
              done: true,
              status: status === 'Shipping' ? `Shipped (Receipt: ZB${Math.floor(1000000 + Math.random()*9000000)})` : step.status
            };
          }
          // Mark previous steps as done too
          if (status === 'Completed' && step.status !== 'Cancelled') {
            return { ...step, done: true, time: step.time || `${dateStr} WIB` };
          }
          if (status === 'Shipping' && (step.status === 'Order Processed' || step.status === 'Packed & Ready')) {
            return { ...step, done: true, time: step.time || `${dateStr} WIB` };
          }
          if (status === 'Packing' && step.status === 'Order Processed') {
            return { ...step, done: true, time: step.time || `${dateStr} WIB` };
          }
          return step;
        });

        return {
          ...ord,
          status,
          trackingTimeline: timeline
        };
      }
      return ord;
    });

    saveOrders(updated);
  };

  // --- USER PROFILE ACTIONS ---
  const login = (email: string, password: string): { success: boolean; error?: string } => {
    const formattedEmail = email.toLowerCase().trim();
    
    if (formattedEmail === 'admin@zonaban.com') {
      if (password === 'admin123') {
        const adminProfile: UserProfile = {
          name: 'Admin Zona Ban',
          email: 'admin@zonaban.com',
          phone: '08111222333',
          points: 0,
          address: 'Zona Ban Semarang HQ, Jl. Jend. Sudirman 123, Semarang',
          role: 'admin'
        };
        saveUser(adminProfile);
        return { success: true };
      } else {
        return { success: false, error: 'Password admin salah.' };
      }
    }

    if (formattedEmail === 'hizkia@example.com') {
      if (password === 'customer123') {
        const userProfile: UserProfile = {
          name: 'Hizkia Ariel Wijono',
          email: 'hizkia@example.com',
          phone: '085123456789',
          points: 1540,
          address: 'Jl. Jenderal Sudirman No. 42, Cabean, Semarang Barat, Semarang, 50141',
          role: 'user'
        };
        saveUser(userProfile);
        return { success: true };
      } else {
        return { success: false, error: 'Password customer salah.' };
      }
    }

    // Allow custom customer accounts with 'customer123'
    if (password === 'customer123') {
      const nameFromEmail = email.split('@')[0];
      const customUserProfile: UserProfile = {
        name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
        email: formattedEmail,
        phone: '085987654321',
        points: 100,
        address: 'Jl. Jend. Sudirman No. 123, Semarang',
        role: 'user'
      };
      saveUser(customUserProfile);
      return { success: true };
    }

    return { success: false, error: 'Kombinasi email/password salah. Gunakan password "customer123" untuk mendaftar akun baru.' };
  };

  const loginAs = (role: 'user' | 'admin') => {
    if (role === 'admin') {
      login('admin@zonaban.com', 'admin123');
    } else {
      login('hizkia@example.com', 'customer123');
    }
  };

  const logout = () => {
    saveUser(null);
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    if (currentUser) {
      saveUser({ ...currentUser, ...profile });
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        currentUser,
        addProduct,
        editProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        placeOrder,
        updateOrderStatus,
        loginAs,
        login,
        logout,
        updateProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
};
