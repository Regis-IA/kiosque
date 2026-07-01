import { useState, useEffect, useMemo } from 'react';
import { Product, CartItem, Order } from './types';
import { PRODUCTS, TIMELINE } from './data';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import Timeline from './components/Timeline';
import BrandWall from './components/BrandWall';
import ComparisonModal from './components/ComparisonModal';
import AdminDashboard from './components/AdminDashboard';
import { Search, SlidersHorizontal, ArrowLeftRight, ChevronLeft, ChevronRight, HelpCircle, Flame, Star, Sparkles, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Seeding standard historic orders inside LocalStorage to populate the admin chart beautifully
const SEED_ORDERS: Order[] = [
  {
    id: 'CMD-82914',
    customerName: 'Marie-Antoinette de Bourbon',
    customerEmail: 'antoinette@versailles.fr',
    customerPhone: '01 43 00 17 89',
    items: [{ product: PRODUCTS[0], quantity: 2 }], // Dom Pérignon
    total: 490.00,
    status: 'completed',
    createdAt: '30/06/2026 10:14',
    deliveryMethod: 'livraison'
  },
  {
    id: 'CMD-23504',
    customerName: 'Lord Arthur Guinness III',
    customerEmail: 'arthur.guinness@dublin.ie',
    customerPhone: '+353 1 453 1759',
    items: [
      { product: PRODUCTS[1], quantity: 12 }, // Guinness
      { product: PRODUCTS[9], quantity: 1 }   // Johnnie Walker
    ],
    total: 90.00,
    status: 'preparing',
    createdAt: '30/06/2026 11:42',
    deliveryMethod: 'retrait'
  },
  {
    id: 'CMD-90412',
    customerName: 'Winston Churchill',
    customerEmail: 'churchill@downingstreet.gov.uk',
    customerPhone: '+44 20 7925 0000',
    items: [{ product: PRODUCTS[2], quantity: 1 }], // Louis XIII
    total: 3200.00,
    status: 'pending',
    createdAt: '30/06/2026 12:05',
    deliveryMethod: 'livraison'
  }
];

export default function App() {
  // Application State
  const [activeTab, setActiveTab] = useState<'collection' | 'history' | 'brands'>('collection');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // Cart & Comparison States
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [productsToCompare, setProductsToCompare] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Administrative States (orders and stock blocklist)
  const [orders, setOrders] = useState<Order[]>([]);
  const [disabledProductIds, setDisabledProductIds] = useState<string[]>([]);

  // Filtering & Sorting States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Carousel State for Featured Bottles in Hero
  const featuredProducts = useMemo(() => PRODUCTS.filter(p => p.isFeatured), []);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const prevProduct = useMemo(() => {
    if (!featuredProducts.length) return null;
    return featuredProducts[(carouselIndex - 1 + featuredProducts.length) % featuredProducts.length];
  }, [featuredProducts, carouselIndex]);

  const nextProduct = useMemo(() => {
    if (!featuredProducts.length) return null;
    return featuredProducts[(carouselIndex + 1) % featuredProducts.length];
  }, [featuredProducts, carouselIndex]);

  // Initialize and load persistent data
  useEffect(() => {
    // Sync theme class with document element
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Load local storage cart if any
    const savedCart = localStorage.getItem('kiosque_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }

    // Load local storage orders or seed them
    const savedOrders = localStorage.getItem('kiosque_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error(e);
      }
    } else {
      localStorage.setItem('kiosque_orders', JSON.stringify(SEED_ORDERS));
      setOrders(SEED_ORDERS);
    }

    // Load product availability exclusions
    const savedDisables = localStorage.getItem('kiosque_disabled_products');
    if (savedDisables) {
      try {
        setDisabledProductIds(JSON.parse(savedDisables));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Sync state helpers
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    localStorage.setItem('kiosque_cart', JSON.stringify(updatedCart));
  };

  const saveOrdersToStorage = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('kiosque_orders', JSON.stringify(updatedOrders));
  };

  const saveDisabledProductsToStorage = (updatedExclusions: string[]) => {
    setDisabledProductIds(updatedExclusions);
    localStorage.setItem('kiosque_disabled_products', JSON.stringify(updatedExclusions));
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    // Check if the item is disabled by Admin
    if (disabledProductIds.includes(product.id)) {
      alert(`Nous sommes désolés, le flacon de ${product.name} est temporairement en rupture de stock au Kiosque.`);
      return;
    }

    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    let updatedCart = [...cartItems];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({ product, quantity: 1 });
    }

    saveCartToStorage(updatedCart);
    setIsCartOpen(true); // Open the live cart drawer
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updatedCart = cartItems.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCartToStorage(updatedCart);
  };

  const handleRemoveItem = (productId: string) => {
    const updatedCart = cartItems.filter(item => item.product.id !== productId);
    saveCartToStorage(updatedCart);
  };

  const handleCheckoutSuccess = (customerDetails: { name: string; email: string; phone: string; deliveryMethod: string }, couponDiscount: number) => {
    // Calculate total price after promo
    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const total = Math.max(0, subtotal - subtotal * couponDiscount);

    const generatedOrderId = 'CMD-' + Math.floor(Math.random() * 90000 + 10000);
    const newOrder: Order = {
      id: generatedOrderId,
      customerName: customerDetails.name,
      customerEmail: customerDetails.email,
      customerPhone: customerDetails.phone,
      items: [...cartItems],
      total: total,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      deliveryMethod: customerDetails.deliveryMethod
    };

    const updatedOrders = [newOrder, ...orders];
    saveOrdersToStorage(updatedOrders);
    
    // Empty cart state on checkout completion
    saveCartToStorage([]);
  };

  // Comparison operations
  const handleToggleComparison = (product: Product) => {
    const exists = productsToCompare.some(p => p.id === product.id);
    if (exists) {
      setProductsToCompare(productsToCompare.filter(p => p.id !== product.id));
    } else {
      if (productsToCompare.length >= 3) {
        alert('Vous pouvez comparer jusqu\'à 3 flacons d\'exception simultanément.');
        return;
      }
      setProductsToCompare([...productsToCompare, product]);
      setIsCompareOpen(true);
    }
  };

  const handleRemoveFromCompare = (productId: string) => {
    setProductsToCompare(productsToCompare.filter(p => p.id !== productId));
  };

  // Admin controls
  const handleUpdateOrderStatus = (orderId: string, status: 'pending' | 'preparing' | 'completed') => {
    const updatedOrders = orders.map(o =>
      o.id === orderId ? { ...o, status } : o
    );
    saveOrdersToStorage(updatedOrders);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Voulez-vous vraiment archiver cette réservation historique ?')) {
      const updatedOrders = orders.filter(o => o.id !== orderId);
      saveOrdersToStorage(updatedOrders);
    }
  };

  const handleToggleProductAvailability = (productId: string) => {
    const isExcluded = disabledProductIds.includes(productId);
    let updated: string[];
    if (isExcluded) {
      updated = disabledProductIds.filter(id => id !== productId);
    } else {
      updated = [...disabledProductIds, productId];
    }
    saveDisabledProductsToStorage(updated);
  };

  // Live filtered items for the catalog
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Search query filter (matches name, brand, origin, category)
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

      // Price filter
      let matchesPrice = true;
      if (selectedPriceRange === 'low') {
        matchesPrice = product.price < 10;
      } else if (selectedPriceRange === 'mid') {
        matchesPrice = product.price >= 10 && product.price <= 100;
      } else if (selectedPriceRange === 'high') {
        matchesPrice = product.price > 100;
      }

      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      // Sorting
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'founded-oldest') return a.foundedYear - b.foundedYear;
      return 0; // Default featured (or sorted by order)
    });
  }, [searchQuery, selectedCategory, selectedPriceRange, sortBy]);

  // Carousel slider navigations
  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans relative overflow-x-hidden ${
      darkMode 
        ? 'bg-[#0A2540] text-brand-ivory' 
        : 'bg-[#F8F6F0] text-[#0A2540]'
    }`}>
      
      {/* Background Atmosphere */}
      {darkMode && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#E8C94F] opacity-[0.03] blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#8B1A2A] opacity-[0.08] blur-[150px]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,37,64,0.4)_70%,#0A2540_100%)]"></div>
        </div>
      )}
      
      {/* Header Navigation */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        compareCount={productsToCompare.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
      />

      {/* Main Container */}
      <main className="pb-24">
        
        {/* ADMIN MODE BANNER */}
        {isAdmin && (
          <div className="bg-brand-bordeaux text-white py-3 text-center text-xs font-mono tracking-widest uppercase border-b border-brand-gold/10">
            🛡️ ACCÈS PROPRIÉTAIRE : SIMULATEUR DE TABLEAU DE BORD D'EXPLOITATION ACTIF
          </div>
        )}

        {isAdmin ? (
          /* ADMINISTRATIVE VIEW */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
            <AdminDashboard
              products={PRODUCTS}
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
              onToggleProductAvailability={handleToggleProductAvailability}
              disabledProductIds={disabledProductIds}
              darkMode={darkMode}
            />
          </div>
        ) : (
          /* PUBLIC VISITOR PAGES */
          <>
            {activeTab === 'collection' && (
              <>
                {/* 1. HERO PLEIN ÉCRAN */}
                <header className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden py-16 px-4">
                  
                  {/* Decorative background overlay */}
                  <div className="absolute inset-0 z-0 bg-cover bg-center opacity-15 saturate-50 mix-blend-overlay pointer-events-none" 
                       style={{ backgroundImage: `url('https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1600&auto=format&fit=crop')` }} />
                  
                  {/* Dynamic brand color radial glow backdrop */}
                  <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none transition-colors duration-1000"
                    style={{ backgroundColor: featuredProducts[carouselIndex]?.brandColor || '#E8C94F' }}
                  />

                  {/* Brand Tagline Header */}
                  <div className="z-10 text-center max-w-4xl px-4 flex flex-col items-center">
                    
                    {/* Golden seal */}
                    <motion.div 
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-full border border-brand-gold bg-brand-charcoal text-brand-gold text-2xl"
                    >
                      👑
                    </motion.div>

                    <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none mb-4 text-center">
                      <span className="block text-brand-gold">Le Kiosque</span>
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-ivory via-brand-gold to-brand-ivory font-light italic">
                        des Grandes Marques Historiques
                      </span>
                    </h1>

                    <p className="font-mono text-xs sm:text-sm tracking-[0.2em] text-brand-gold uppercase mb-8">
                      Depuis 1759 · 50+ marques · 30 pays d'origine
                    </p>

                    {/* Animated counters banner */}
                    <div className="grid grid-cols-3 gap-3 sm:gap-6 bg-brand-charcoal/80 border border-brand-gold/20 p-4 rounded-xl max-w-2xl w-full text-center mb-12 shadow-2xl glass-effect">
                      <div>
                        <span className="block font-display font-bold text-xl sm:text-3xl text-brand-gold">127</span>
                        <span className="block font-mono text-[9px] tracking-wider text-brand-ivory/60 uppercase">Références d'art</span>
                      </div>
                      <div className="border-x border-brand-gold/15">
                        <span className="block font-display font-bold text-xl sm:text-3xl text-brand-gold">50</span>
                        <span className="block font-mono text-[9px] tracking-wider text-brand-ivory/60 uppercase">Maisons Nobles</span>
                      </div>
                      <div>
                        <span className="block font-display font-bold text-xl sm:text-3xl text-brand-gold">30</span>
                        <span className="block font-mono text-[9px] tracking-wider text-brand-ivory/60 uppercase">Pays Certifiés</span>
                      </div>
                    </div>
                  </div>

                  {/* 3D CAROUSEL SECTION OF FEATURED BOTTLES (CoverFlow presentation) */}
                  <div className="z-10 w-full max-w-4xl mt-6 px-4">
                    <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 bg-black/40 border border-brand-gold/10 p-6 sm:p-8 rounded-2xl glass-effect shadow-2xl">
                      
                      {/* Left and Right Nav buttons */}
                      <button 
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full border border-brand-gold/30 bg-brand-charcoal text-brand-gold hover:bg-brand-gold/20 active:scale-95 transition-all"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button 
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full border border-brand-gold/30 bg-brand-charcoal text-brand-gold hover:bg-brand-gold/20 active:scale-95 transition-all"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Carousel Left Text side: Description */}
                      <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
                        <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase">
                          ★ Pièce Maîtresse du Kiosque ★
                        </span>
                        <h2 className="font-display font-bold text-3xl text-brand-gold tracking-wide mt-1">
                          {featuredProducts[carouselIndex]?.name}
                        </h2>
                        <span className="font-mono text-xs opacity-70 block mt-0.5 mb-3">
                          Par {featuredProducts[carouselIndex]?.brand} · {featuredProducts[carouselIndex]?.origin}
                        </span>

                        <p className="text-xs sm:text-sm opacity-85 leading-relaxed italic mb-4">
                          "{featuredProducts[carouselIndex]?.description}"
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="px-2 py-0.5 rounded border border-brand-gold/25 bg-brand-gold/5 text-[9px] font-mono tracking-wider text-brand-gold">
                            {featuredProducts[carouselIndex]?.millesime}
                          </span>
                          <span className="px-2 py-0.5 rounded border border-brand-gold/25 bg-brand-gold/5 text-[9px] font-mono tracking-wider text-brand-gold">
                            {featuredProducts[carouselIndex]?.volume}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div>
                            <span className="block text-[8px] font-mono uppercase opacity-60">Tarif Unique</span>
                            <span className="font-display font-bold text-2xl text-brand-gold tracking-wider">
                              {featuredProducts[carouselIndex]?.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                            </span>
                          </div>

                          <button
                            onClick={() => handleAddToCart(featuredProducts[carouselIndex])}
                            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 font-sans font-bold text-xs uppercase tracking-wider transition-all shadow"
                          >
                            <span>Réserver cette œuvre</span>
                          </button>
                        </div>
                      </div>

                      {/* Carousel Right Image side: 3-Card Immersive Showcase with actual beverage images */}
                      <div className="w-full md:w-1/2 flex items-end justify-center gap-4 md:gap-5 min-h-[320px] sm:min-h-[380px] md:min-h-[460px] py-6 relative select-none">
                        
                        {/* Left Card (Previous product) - Hidden on mobile, visible on tablet/desktop */}
                        {prevProduct && (
                          <div 
                            onClick={prevSlide}
                            className="hidden md:flex w-40 lg:w-44 h-[320px] lg:h-[360px] bg-[#0D0D0D] border border-brand-gold/15 hover:border-brand-gold/40 rounded-t-full relative flex-col items-center pt-8 cursor-pointer group transition-all duration-500 scale-90 opacity-60 hover:opacity-90 hover:scale-95"
                          >
                            <div className="absolute inset-0 rounded-t-full bg-gradient-to-b from-brand-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            <div className="w-24 h-[160px] lg:h-[180px] mb-4 flex items-end justify-center relative">
                              <img
                                src={prevProduct.image}
                                alt={prevProduct.name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-36 object-cover rounded-lg shadow-[0_0_15px_rgba(232,201,79,0.15)] group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <div className="text-center px-2 z-10 w-full">
                              <h3 className="font-display text-[11px] text-brand-gold mb-0.5 font-bold truncate px-1">{prevProduct.name}</h3>
                              <p className="text-[8px] uppercase tracking-widest opacity-60 mb-1 truncate px-1">{prevProduct.brand}</p>
                              <span className="text-[11px] font-mono tracking-wider">{prevProduct.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</span>
                            </div>
                          </div>
                        )}

                        {/* Center Card (Active product) - Always visible, beautifully featured & elevated */}
                        <div className="w-52 sm:w-56 md:w-52 lg:w-60 h-[360px] sm:h-[400px] md:h-[380px] lg:h-[420px] bg-[#0D0D0D] border-2 border-brand-gold rounded-t-full relative flex flex-col items-center pt-10 overflow-hidden shadow-[0_0_35px_rgba(232,201,79,0.25)] z-10 transition-all duration-500">
                          <div className="absolute top-0 w-full h-1 bg-brand-gold" />
                          <div className="absolute top-6 right-6 text-[8px] text-brand-gold border border-brand-gold/30 rounded-full px-2 py-0.5 uppercase tracking-widest bg-black/40">
                            Vedette
                          </div>
                          <div className="w-28 h-[200px] lg:h-[220px] mb-4 flex items-end justify-center relative group">
                            <img
                              src={featuredProducts[carouselIndex]?.image}
                              alt={featuredProducts[carouselIndex]?.name}
                              referrerPolicy="no-referrer"
                              className="w-20 h-44 lg:w-24 lg:h-48 object-cover rounded-lg shadow-[0_0_25px_rgba(232,201,79,0.3)] transition-transform duration-700 ease-out group-hover:scale-115"
                            />
                          </div>
                          <div className="text-center px-3 relative z-10 w-full">
                            <h3 className="font-display text-xs lg:text-sm text-brand-gold mb-0.5 font-bold truncate px-1">{featuredProducts[carouselIndex]?.name}</h3>
                            <p className="text-[9px] uppercase tracking-widest opacity-60 mb-2 truncate px-1">{featuredProducts[carouselIndex]?.brand}</p>
                            <span className="text-xs lg:text-sm font-mono tracking-wider font-semibold">
                              {featuredProducts[carouselIndex]?.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                            </span>
                          </div>
                        </div>

                        {/* Right Card (Next product) - Hidden on mobile, visible on tablet/desktop */}
                        {nextProduct && (
                          <div 
                            onClick={nextSlide}
                            className="hidden md:flex w-40 lg:w-44 h-[320px] lg:h-[360px] bg-[#0D0D0D] border border-brand-gold/15 hover:border-brand-gold/40 rounded-t-full relative flex-col items-center pt-8 cursor-pointer group transition-all duration-500 scale-90 opacity-60 hover:opacity-90 hover:scale-95"
                          >
                            <div className="absolute inset-0 rounded-t-full bg-gradient-to-b from-brand-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            <div className="w-24 h-[160px] lg:h-[180px] mb-4 flex items-end justify-center relative">
                              <img
                                src={nextProduct.image}
                                alt={nextProduct.name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-36 object-cover rounded-lg shadow-[0_0_15px_rgba(232,201,79,0.15)] group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <div className="text-center px-2 z-10 w-full">
                              <h3 className="font-display text-[11px] text-brand-gold mb-0.5 font-bold truncate px-1">{nextProduct.name}</h3>
                              <p className="text-[8px] uppercase tracking-widest opacity-60 mb-1 truncate px-1">{nextProduct.brand}</p>
                              <span className="text-[11px] font-mono tracking-wider">{nextProduct.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</span>
                            </div>
                          </div>
                        )}

                      </div>

                    </div>
                  </div>
                </header>

                {/* 2. LIVE CATALOGUE FILTER & SEARCH GRID */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                  
                  {/* Category Filter Pills & Search Section Header */}
                  <div className="border-b border-brand-gold/15 pb-6 mb-10">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                      
                      {/* Left: Section titles */}
                      <div>
                        <h3 className="font-display font-bold text-2xl tracking-wide flex items-center gap-2">
                          <span className="text-brand-gold">✦</span>
                          <span>La Collection des Flacons d'Or</span>
                        </h3>
                        <p className="font-mono text-[9px] uppercase tracking-widest text-brand-gold/80">
                          Filtration en temps réel sur notre caveau légendaire
                        </p>
                      </div>

                      {/* Right: Search bar & Filters toolbar */}
                      <div className="flex flex-wrap items-center gap-3">
                        {/* Search input */}
                        <div className="relative min-w-[240px] flex-grow md:flex-grow-0">
                          <input
                            type="text"
                            placeholder="Rechercher (ex: Dom Pérignon, Irlande...)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg text-xs bg-brand-charcoal/40 border-brand-gold/20 text-brand-gold placeholder-brand-gold/45 focus:outline-none focus:border-brand-gold font-sans"
                          />
                          <Search className="absolute right-3 top-2.5 w-4 h-4 text-brand-gold/40 pointer-events-none" />
                        </div>

                        {/* Price Range Filter */}
                        <div className="relative">
                          <select
                            value={selectedPriceRange}
                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                            className="px-3 py-2 border rounded-lg text-xs bg-brand-charcoal/40 border-brand-gold/20 text-brand-gold focus:outline-none focus:border-brand-gold font-sans"
                          >
                            <option value="all">Tous les Tarifs</option>
                            <option value="low">Petites Curiosités (&lt; 10 €)</option>
                            <option value="mid">Belles Découvertes (10 - 100 €)</option>
                            <option value="high">Pièces Impériales (&gt; 100 €)</option>
                          </select>
                        </div>

                        {/* Sorting selection */}
                        <div className="relative">
                          <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-3 py-2 border rounded-lg text-xs bg-brand-charcoal/40 border-brand-gold/20 text-brand-gold focus:outline-none focus:border-brand-gold font-sans"
                          >
                            <option value="featured">Sélection Vedettes</option>
                            <option value="price-asc">Tarif : Croissant</option>
                            <option value="price-desc">Tarif : Décroissant</option>
                            <option value="founded-oldest">Année de Fondation</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    {/* Category Selector Pills */}
                    <div className="flex flex-wrap items-center gap-2 mt-6">
                      {[
                        { id: 'all', label: 'Toutes les Boissons', icon: '🍾' },
                        { id: 'champagne', label: 'Champagnes', icon: '🥂' },
                        { id: 'wine', label: 'Vins Classés', icon: '🍷' },
                        { id: 'spirit', label: 'Spiritueux d\'Art', icon: '🥃' },
                        { id: 'beer', label: 'Bières Légendes', icon: '🍺' },
                        { id: 'soft', label: 'Élixirs Softs', icon: '🥤' },
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all border ${
                            selectedCategory === cat.id
                              ? 'bg-brand-gold text-brand-charcoal border-brand-gold font-bold shadow'
                              : darkMode
                                ? 'border-brand-gold/10 hover:border-brand-gold/30 text-brand-ivory/80 hover:text-brand-ivory'
                                : 'border-brand-blue/10 hover:border-brand-blue/30 text-brand-blue/80 hover:text-brand-blue'
                          }`}
                        >
                          <span>{cat.icon}</span>
                          <span>{cat.label}</span>
                        </button>
                      ))}
                    </div>

                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((product) => {
                        const isComparing = productsToCompare.some(p => p.id === product.id);
                        return (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={handleAddToCart}
                            onAddToCompare={handleToggleComparison}
                            isComparing={isComparing}
                            darkMode={darkMode}
                          />
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Empty state catalog */}
                  {filteredProducts.length === 0 && (
                    <div className="text-center py-20 bg-brand-charcoal/10 border border-brand-gold/10 rounded-xl max-w-xl mx-auto">
                      <span className="text-4xl">🔍</span>
                      <h4 className="font-display font-medium text-lg text-brand-gold/80 mt-2">
                        Aucun flacon ne correspond à vos filtres
                      </h4>
                      <p className="text-xs opacity-70 mt-1 max-w-xs mx-auto">
                        Essayez de modifier votre recherche ou de réinitialiser vos critères de sélection de boissons.
                      </p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory('all');
                          setSelectedPriceRange('all');
                          setSortBy('featured');
                        }}
                        className="mt-4 px-4 py-2 rounded-lg bg-brand-gold text-brand-charcoal text-xs font-bold hover:bg-brand-gold/90 transition-colors uppercase"
                      >
                        Réinitialiser les filtres
                      </button>
                    </div>
                  )}

                </section>
              </>
            )}

            {/* TIMELINE VIEW */}
            {activeTab === 'history' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <Timeline darkMode={darkMode} />
              </div>
            )}

            {/* BRAND WALL VIEW */}
            {activeTab === 'brands' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <BrandWall darkMode={darkMode} />
              </div>
            )}
          </>
        )}

      </main>

      {/* FOOTER */}
      <footer className={`border-t py-12 transition-colors duration-300 ${
        darkMode 
          ? 'bg-brand-charcoal/60 border-brand-gold/10 text-brand-ivory/60' 
          : 'bg-white border-brand-blue/10 text-brand-blue/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-center md:text-left">
          
          <div>
            <span className="block font-display font-bold text-sm text-brand-gold tracking-widest">
              LE KIOSQUE DES MARQUES HISTORIQUES
            </span>
            <span className="block text-[9px] mt-0.5">
              Le Musée Vivant de l'Art Liquide Mondial d'Époque
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <span>🛡️ LICENCE D'EXPLOITATION PREMIUM</span>
            <span>★ DEPUIS 1759 - DUBLIN, PARIS, MILAN</span>
            <span>© 2026 KIOSQUE HISTORIQUE</span>
          </div>

        </div>
      </footer>

      {/* Cart Sidebar slide-over Drawer */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckoutSuccess}
        darkMode={darkMode}
      />

      {/* Comparison Modal pop-up window */}
      <ComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        productsToCompare={productsToCompare}
        onRemoveFromCompare={handleRemoveFromCompare}
        onAddToCart={handleAddToCart}
        darkMode={darkMode}
      />

    </div>
  );
}
