import React, { useState } from 'react';
import { Product } from '../types';
import { History, Scale, ShoppingCart, HelpCircle, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToCompare: (product: Product) => void;
  isComparing: boolean;
  darkMode: boolean;
  key?: React.Key;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToCompare,
  isComparing,
  darkMode,
}: ProductCardProps) {
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Map categories to French names and icons
  const categoryMetadata = {
    champagne: { label: 'Champagne de Prestige', icon: '🥂', color: 'text-brand-gold' },
    wine: { label: 'Grand Cru Classé', icon: '🍷', color: 'text-brand-bordeaux' },
    spirit: { label: 'Spiritueux d\'Exception', icon: '🥃', color: 'text-brand-gold' },
    beer: { label: 'Bière Historique', icon: '🍺', color: 'text-amber-500' },
    soft: { label: 'Émulsion Légendaire', icon: '🥤', color: 'text-red-500' },
  };

  const currentMeta = categoryMetadata[product.category] || { label: 'Boisson', icon: '🍾', color: 'text-white' };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4 }}
        className={`relative flex flex-col justify-between overflow-hidden shadow-2xl border transition-all duration-500 group ${
          darkMode
            ? 'bg-[#0D0D0D] border-brand-gold/15 hover:border-brand-gold hover:shadow-[0_0_30px_rgba(232,201,79,0.15)] text-brand-ivory rounded-t-[120px] pt-12 pb-4'
            : 'bg-white border-brand-blue/10 hover:border-brand-blue/30 text-brand-blue rounded-xl'
        }`}
        style={{
          // Apply custom golden/brand-color dynamic shadow glow at hover
          '--hover-glow': product.brandColor,
        } as React.CSSProperties}
      >
        {/* Subtle Brand Background Glow on Hover */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none ${
            darkMode ? 'bg-gradient-to-b from-brand-gold/20 via-transparent to-transparent' : ''
          }`}
          style={!darkMode ? { backgroundColor: product.brandColor } : undefined}
        />

        {/* Card Header (Category, Badge, Compare) */}
        <div className="p-4 flex items-center justify-between z-10">
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-brand-gold">
            <span>{currentMeta.icon}</span>
            <span>{currentMeta.label}</span>
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onAddToCompare(product)}
              className={`p-1.5 rounded-full border transition-all duration-200 ${
                isComparing
                  ? 'bg-brand-gold/20 border-brand-gold text-brand-gold'
                  : darkMode
                    ? 'border-brand-gold/10 text-brand-ivory/60 hover:text-brand-gold hover:border-brand-gold/30'
                    : 'border-brand-blue/10 text-brand-blue/60 hover:text-brand-blue hover:border-brand-blue/30'
              }`}
              title="Comparer cette boisson"
            >
              <Scale className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Product Image Stage */}
        <div className={`relative h-64 overflow-hidden flex items-center justify-center p-6 ${
          darkMode ? 'bg-gradient-to-b from-brand-charcoal/20 to-brand-charcoal/80' : 'bg-gradient-to-b from-brand-charcoal/10 to-brand-charcoal/40'
        }`}>
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700 ease-out ${
              product.glassFrost ? 'beer-frost-hover' : ''
            }`}
          />
          
          {/* Elegant Vintage Frame overlay */}
          <div className="absolute inset-4 border border-brand-gold/10 group-hover:border-brand-gold/30 pointer-events-none transition-colors duration-500 rounded" />

          {/* Reflet Doré CSS hover effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-brand-gold/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

          {/* Country of Origin Badge */}
          <div className="absolute bottom-6 left-6 flex items-center gap-1 bg-brand-charcoal/80 border border-brand-gold/20 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider text-brand-gold">
            <MapPin className="w-3 h-3" />
            <span>{product.origin.toUpperCase()}</span>
          </div>
        </div>

        {/* Product Details Block */}
        <div className="p-5 flex-grow flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-mono text-[10px] tracking-wider uppercase opacity-75">
                {product.brand}
              </span>
              <span className="font-mono text-[9px] text-brand-gold">
                Fondée en {product.foundedYear}
              </span>
            </div>

            <h3 className="font-display font-semibold text-lg sm:text-xl tracking-wide group-hover:text-brand-gold transition-colors duration-300">
              {product.name}
            </h3>

            <p className={`mt-2 text-xs line-clamp-2 leading-relaxed ${darkMode ? 'text-brand-ivory/70' : 'text-brand-blue/70'}`}>
              {product.description}
            </p>

            {/* Vintage Millesime / Heritage badge */}
            <div className="mt-3 inline-flex items-center gap-1 bg-brand-charcoal/5 border border-brand-gold/10 px-2 py-1 rounded text-[10px] font-mono text-brand-gold">
              <span>🛡️</span>
              <span>{product.millesime}</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-brand-gold/10 flex items-center justify-between">
            {/* Price section in gold */}
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-wider text-brand-gold/65">
                Tarif d'Exception
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-brand-gold tracking-wider">
                {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
              </span>
            </div>

            {/* Actions: History & Cart */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setShowHistoryModal(true)}
                className={`p-2 rounded-lg border transition-all duration-200 ${
                  darkMode
                    ? 'border-brand-gold/20 hover:bg-brand-gold/10 text-brand-gold/80 hover:text-brand-gold'
                    : 'border-brand-blue/25 hover:bg-brand-blue/5 text-brand-blue/80 hover:text-brand-blue'
                }`}
                title="Découvrir l'histoire légendaire"
              >
                <History className="w-4 h-4" />
              </button>

              <button
                onClick={() => onAddToCart(product)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 border border-brand-gold font-sans font-medium text-xs tracking-wide active:scale-95 transition-all duration-150 shadow"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Réserver</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* History & Museum artwork Modal */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistoryModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className={`relative max-w-2xl w-full rounded-2xl overflow-hidden border shadow-2xl glass-card flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh] ${
                darkMode ? 'text-brand-ivory' : 'bg-brand-blue text-brand-ivory'
              }`}
            >
              {/* Image Column */}
              <div className="relative w-full md:w-2/5 h-48 md:h-auto">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-brand-charcoal via-transparent to-transparent" />
                
                {/* Crest emblem */}
                <div className="absolute top-4 left-4 bg-brand-gold text-brand-charcoal p-1.5 rounded-full font-serif text-lg font-bold shadow-md">
                  👑
                </div>
              </div>

              {/* Text & History Column */}
              <div className="p-6 md:p-8 flex-grow overflow-y-auto flex flex-col justify-between">
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="absolute top-4 right-4 text-brand-ivory/60 hover:text-brand-gold p-1"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-brand-gold uppercase bg-brand-gold/10 px-2 py-0.5 rounded">
                      Œuvre d'Art Liquide
                    </span>
                    <span className="text-xs opacity-75">{product.volume} · {product.alcoholByVol}% Vol.</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-gold tracking-wide">
                    {product.name}
                  </h3>
                  <p className="font-mono text-xs text-brand-gold/80 mb-4 italic">
                    Par {product.brand} · Origine : {product.origin} (depuis {product.foundedYear})
                  </p>

                  <h4 className="font-display font-medium text-lg text-brand-gold/90 border-b border-brand-gold/10 pb-1 mb-2">
                    L'Épopée Historique
                  </h4>
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-ivory/80 whitespace-pre-line">
                    {product.history}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-gold/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-brand-gold/70">
                      Disponibilité Limitée
                    </span>
                    <span className="font-display font-bold text-xl text-brand-gold">
                      {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        setShowHistoryModal(false);
                      }}
                      className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-150 shadow"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Ajouter au Panier</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
