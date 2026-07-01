import { Product } from '../types';
import { X, Scale, ShoppingCart, Trash } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  productsToCompare: Product[];
  onRemoveFromCompare: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  darkMode: boolean;
}

export default function ComparisonModal({
  isOpen,
  onClose,
  productsToCompare,
  onRemoveFromCompare,
  onAddToCart,
  darkMode,
}: ComparisonModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className={`relative max-w-4xl w-full rounded-2xl overflow-hidden border shadow-2xl z-10 glass-card p-6 sm:p-8 flex flex-col justify-between max-h-[90vh] ${
              darkMode ? 'text-brand-ivory' : 'bg-brand-blue text-brand-ivory'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-gold/15 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-gold tracking-wide">
                    Comparateur d'Exceptions
                  </h3>
                  <p className="font-mono text-[9px] text-brand-gold/80 uppercase tracking-widest">
                    Analyse comparative des grandes bouteilles historiques
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-brand-gold/10 text-brand-gold/80 hover:text-brand-gold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Table or Empty Grid */}
            <div className="flex-1 overflow-x-auto overflow-y-auto pb-4">
              {productsToCompare.length === 0 ? (
                <div className="text-center py-12 flex flex-col items-center justify-center">
                  <span className="text-3xl mb-3">⚖️</span>
                  <h4 className="font-display font-medium text-lg text-brand-gold/80">
                    Aucun flacon sélectionné
                  </h4>
                  <p className="text-xs opacity-70 max-w-xs mt-1">
                    Ajoutez des bouteilles depuis la collection en cliquant sur l'icône de balance pour lancer le comparatif de prestige.
                  </p>
                </div>
              ) : (
                <table className="w-full text-left font-sans text-xs border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-brand-gold/10">
                      <th className="py-3 px-4 font-mono uppercase text-brand-gold/85 text-[10px] w-1/4">Critères de Distinction</th>
                      {productsToCompare.map((p) => (
                        <th key={p.id} className="py-3 px-4 w-1/4">
                          <div className="flex flex-col items-start gap-1">
                            <span className="font-mono text-[8px] text-brand-gold uppercase tracking-wider">
                              {p.brand}
                            </span>
                            <span className="font-display font-semibold text-sm text-brand-gold truncate max-w-[150px]">
                              {p.name}
                            </span>
                            <button
                              onClick={() => onRemoveFromCompare(p.id)}
                              className="text-red-400 hover:text-red-300 flex items-center gap-1 font-mono text-[9px] uppercase mt-1 hover:underline"
                            >
                              <Trash className="w-3 h-3" />
                              <span>Retirer</span>
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gold/5">
                    {/* Image stage */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Visuel Prestige</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-16 h-16 rounded object-cover border border-brand-gold/10"
                          />
                        </td>
                      ))}
                    </tr>

                    {/* Category */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Catégorie</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-medium capitalize">
                          {p.category === 'soft' ? 'Élixir Sans Alcool' : p.category}
                        </td>
                      ))}
                    </tr>

                    {/* Origin */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Pays d'Origine</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4">
                          🌍 {p.origin}
                        </td>
                      ))}
                    </tr>

                    {/* Founded Year */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Année de Fondation</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-mono text-brand-gold">
                          Fondée en {p.foundedYear}
                        </td>
                      ))}
                    </tr>

                    {/* Vintage / Millesime */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Héritage / Millésime</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 italic text-brand-gold/95">
                          {p.millesime}
                        </td>
                      ))}
                    </tr>

                    {/* ABV */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Volume d'Alcool</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-mono">
                          {p.alcoholByVol > 0 ? `${p.alcoholByVol}% Vol.` : '0% (Sans Alcool)'}
                        </td>
                      ))}
                    </tr>

                    {/* Volume */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Contenance</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-mono">
                          {p.volume}
                        </td>
                      ))}
                    </tr>

                    {/* Price */}
                    <tr>
                      <td className="py-3 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Tarif d'Exception</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-display font-bold text-sm text-brand-gold">
                          {p.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </td>
                      ))}
                    </tr>

                    {/* Quick Add to Cart */}
                    <tr>
                      <td className="py-4 px-4 font-mono uppercase text-brand-gold/75 text-[9px]">Réservation</td>
                      {productsToCompare.map((p) => (
                        <td key={p.id} className="py-4 px-4">
                          <button
                            onClick={() => {
                              onAddToCart(p);
                              onClose();
                            }}
                            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 text-xs font-semibold uppercase tracking-wide transition-colors shadow"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Réserver</span>
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end mt-6 pt-4 border-t border-brand-gold/15">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 font-sans font-bold text-xs tracking-wider uppercase transition-colors"
              >
                Quitter le Comparateur
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
