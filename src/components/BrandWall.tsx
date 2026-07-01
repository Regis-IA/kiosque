import { useState } from 'react';
import { BRANDS } from '../data';
import { Brand } from '../types';
import { Landmark, ArrowUpRight, Award, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandWallProps {
  darkMode: boolean;
}

export default function BrandWall({ darkMode }: BrandWallProps) {
  const [selectedBrandDetail, setSelectedBrandDetail] = useState<Brand | null>(null);
  const [hoveredBrandId, setHoveredBrandId] = useState<string | null>(null);

  return (
    <div className={`p-6 sm:p-10 rounded-2xl border transition-all duration-300 ${
      darkMode 
        ? 'bg-brand-charcoal border-brand-gold/15 text-brand-ivory' 
        : 'bg-white border-brand-blue/10 text-brand-blue'
    }`}>
      {/* Introduction */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="font-mono text-[10px] tracking-[0.25em] text-brand-gold uppercase block mb-1">
          L'Héraldique des Liquides
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-gold tracking-wide mb-3">
          Le Mur des Grandes Marques
        </h2>
        <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
          Survolez chaque enseigne historique pour faire jaillir ses couleurs officielles originelles. Cliquez sur une marque pour déplier son histoire et son héritage séculaire.
        </p>
      </div>

      {/* Grid of Logos */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
        {BRANDS.map((brand) => {
          const isHovered = hoveredBrandId === brand.id;
          return (
            <motion.div
              key={brand.id}
              whileHover={{ y: -4, scale: 1.02 }}
              onHoverStart={() => setHoveredBrandId(brand.id)}
              onHoverEnd={() => setHoveredBrandId(null)}
              onClick={() => setSelectedBrandDetail(brand)}
              className="relative aspect-[4/3] rounded-xl border p-4 flex flex-col items-center justify-between cursor-pointer transition-all duration-500 overflow-hidden group select-none"
              style={{
                // When hovered, show dynamic glowing shadow with the official brand color
                borderColor: isHovered ? brand.color : 'rgba(232, 201, 79, 0.15)',
                boxShadow: isHovered ? `0 10px 25px -5px ${brand.color}33, 0 8px 10px -6px ${brand.color}22` : 'none',
              }}
            >
              {/* Official Brand Color Wash on Hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ backgroundColor: brand.color }}
              />

              {/* Top corner founded date */}
              <span className="self-end font-mono text-[9px] tracking-wider opacity-60 group-hover:text-brand-gold">
                EST. {brand.founded}
              </span>

              {/* Large Stylized Monogram Logo */}
              <div className="flex flex-col items-center text-center">
                <span
                  className="font-display font-bold text-3xl mb-1 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: isHovered ? brand.color : '#E8C94F' }}
                >
                  {brand.logo.split(' ')[0]}
                </span>
                <span className="font-display font-bold text-sm tracking-widest uppercase group-hover:text-brand-gold transition-colors duration-200">
                  {brand.name}
                </span>
              </div>

              {/* Bottom tag / click indicator */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[8px] text-brand-gold uppercase tracking-widest">
                <span>Découvrir</span>
                <ArrowUpRight className="w-2.5 h-2.5" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Brand Detailed Drawer / Spotlight Modal */}
      <AnimatePresence>
        {selectedBrandDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBrandDetail(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-lg w-full rounded-2xl p-6 sm:p-8 border shadow-2xl glass-card text-brand-ivory"
              style={{
                borderTopColor: selectedBrandDetail.color,
                borderTopWidth: '4px',
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedBrandDetail(null)}
                className="absolute top-4 right-4 text-brand-ivory/60 hover:text-brand-gold p-1"
              >
                <XButton />
              </button>

              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center font-display font-bold text-2xl border bg-brand-charcoal"
                  style={{ borderColor: selectedBrandDetail.color, color: selectedBrandDetail.color }}
                >
                  {selectedBrandDetail.logo.split(' ')[0]}
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-brand-gold tracking-wide">
                    {selectedBrandDetail.name}
                  </h3>
                  <div className="flex items-center gap-3 font-mono text-[10px] text-brand-ivory/60 mt-0.5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-gold" />
                      {selectedBrandDetail.origin}
                    </span>
                    <span>•</span>
                    <span>Fondée en {selectedBrandDetail.founded}</span>
                  </div>
                </div>
              </div>

              {/* Description & History */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-brand-gold/80 mb-1">
                    Philosophie & Identité :
                  </h4>
                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-brand-ivory/80">
                    {selectedBrandDetail.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 bg-brand-charcoal/45 border border-brand-gold/10 p-3 rounded-lg text-xs">
                  <div className="text-xl">🏆</div>
                  <div>
                    <h5 className="font-display font-bold text-brand-gold">Maison de Prestige Certifiée</h5>
                    <p className="opacity-75 text-[10px] font-mono uppercase tracking-wider">Garant d'authenticité et de qualité supérieure mondiale</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-brand-gold/15 flex justify-end">
                <button
                  onClick={() => setSelectedBrandDetail(null)}
                  className="px-5 py-2.5 rounded-lg bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 font-sans font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Help elements
function XButton() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
