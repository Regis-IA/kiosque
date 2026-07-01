import { ShoppingCart, BarChart3, Sun, Moon, Sparkles, Scale, BookOpen } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  compareCount: number;
  onOpenCompare: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  compareCount,
  onOpenCompare,
  activeTab,
  setActiveTab,
  darkMode,
  toggleDarkMode,
  isAdmin,
  setIsAdmin,
}: NavbarProps) {
  const navItems = [
    { id: 'collection', label: 'La Collection', icon: Sparkles },
    { id: 'history', label: 'Frise Historique', icon: BookOpen },
    { id: 'brands', label: 'Mur des Marques', icon: BarChart3 },
  ];

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-300 ${
      darkMode 
        ? 'bg-brand-blue/95 border-brand-gold/20 text-brand-ivory' 
        : 'bg-white/95 border-brand-blue/10 text-brand-blue'
    } backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('collection')}>
            <div className="w-10 h-10 border-2 border-brand-gold flex items-center justify-center rotate-45 bg-brand-charcoal transition-all duration-500 group-hover:rotate-90">
              <span className="-rotate-45 group-hover:-rotate-90 transition-all duration-500 font-display text-xl font-bold text-brand-gold">K</span>
            </div>
            <div>
              <span className="block font-display font-bold text-2xl tracking-[0.2em] uppercase text-brand-gold">
                LE KIOSQUE
              </span>
              <span className="block font-mono text-[9px] tracking-[0.25em] text-brand-gold/70 uppercase">
                Grandes Marques Historiques
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (isAdmin) setIsAdmin(false);
                  }}
                  id={`nav-link-${item.id}`}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md font-sans text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive && !isAdmin
                      ? darkMode
                        ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/30'
                        : 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20'
                      : 'hover:opacity-80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* User Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              id="theme-toggle-btn"
              className={`p-2.5 rounded-full border transition-all duration-200 ${
                darkMode 
                  ? 'border-brand-gold/20 hover:bg-brand-gold/10 text-brand-gold' 
                  : 'border-brand-blue/20 hover:bg-brand-blue/10 text-brand-blue'
              }`}
              title={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre lounge'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Compare Tool Toggle */}
            <button
              onClick={onOpenCompare}
              id="compare-toggle-btn"
              className={`relative p-2.5 rounded-full border transition-all duration-200 ${
                darkMode
                  ? 'border-brand-gold/20 hover:bg-brand-gold/10 text-brand-gold'
                  : 'border-brand-blue/20 hover:bg-brand-blue/10 text-brand-blue'
              }`}
              title="Comparateur de boissons"
            >
              <Scale className="w-4 h-4" />
              {compareCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-brand-charcoal animate-bounce">
                  {compareCount}
                </span>
              )}
            </button>

            {/* Simulated Admin View */}
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              id="admin-dashboard-btn"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-mono border transition-all duration-200 ${
                isAdmin
                  ? 'bg-brand-bordeaux border-brand-bordeaux text-white'
                  : darkMode
                    ? 'border-brand-gold/20 text-brand-gold/80 hover:border-brand-gold hover:text-brand-gold'
                    : 'border-brand-blue/20 text-brand-blue/80 hover:border-brand-blue hover:text-brand-blue'
              }`}
            >
              <span>{isAdmin ? '✨ Kiosque' : '📊 Admin'}</span>
            </button>

            {/* Live Cart Trigger */}
            <button
              onClick={onOpenCart}
              id="cart-trigger-btn"
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-lg font-sans font-medium text-sm border bg-brand-gold text-brand-charcoal border-brand-gold hover:bg-brand-gold/95 shadow-md active:scale-95 transition-all duration-150"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Panier</span>
              <span className="bg-brand-charcoal text-brand-gold text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Submenu Navigation */}
      <div className={`md:hidden flex justify-around py-3 border-t text-xs font-medium ${
        darkMode ? 'bg-brand-blue border-brand-gold/10' : 'bg-gray-50 border-gray-200'
      }`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (isAdmin) setIsAdmin(false);
              }}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive && !isAdmin
                  ? 'text-brand-gold font-bold'
                  : darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
