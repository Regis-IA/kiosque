import { useState } from 'react';
import { HistoricalMilestone } from '../types';
import { TIMELINE } from '../data';
import { Calendar, Award, Shield, Landmark, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TimelineProps {
  darkMode: boolean;
}

export default function Timeline({ darkMode }: TimelineProps) {
  const [selectedBrandFilter, setSelectedBrandFilter] = useState('Tous');
  
  // Extract unique brands present in timeline
  const uniqueBrands = ['Tous', ...Array.from(new Set(TIMELINE.map(m => m.brand)))];

  // Filter milestones based on choice
  const filteredMilestones = selectedBrandFilter === 'Tous'
    ? TIMELINE.sort((a, b) => a.year - b.year)
    : TIMELINE.filter(m => m.brand === selectedBrandFilter).sort((a, b) => a.year - b.year);

  // Decorative icons mapping for years/milestones
  const getDecorativeIcon = (year: number) => {
    if (year < 1750) return <Landmark className="w-4 h-4 text-brand-gold" />;
    if (year < 1820) return <Shield className="w-4 h-4 text-brand-gold" />;
    return <Award className="w-4 h-4 text-brand-gold" />;
  };

  return (
    <div className={`p-6 sm:p-10 rounded-2xl border transition-all duration-300 ${
      darkMode 
        ? 'bg-brand-charcoal border-brand-gold/15 text-brand-ivory' 
        : 'bg-white border-brand-blue/10 text-brand-blue'
    }`}>
      {/* Header and Introduction */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="font-mono text-[10px] tracking-[0.25em] text-brand-gold uppercase block mb-1">
          L'Épopée Secrète des Liquides
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-gold tracking-wide mb-3">
          Chronologie des Grandes Maisons
        </h2>
        <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
          Traversez les siècles de savoir-faire et d'audace. De la viticulture de la Renaissance aux élixirs révolutionnaires de la Belle Époque, découvrez les jalons qui ont façonné le prestige mondial.
        </p>
      </div>

      {/* Brand Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
        {uniqueBrands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrandFilter(brand)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-200 border ${
              selectedBrandFilter === brand
                ? 'bg-brand-gold text-brand-charcoal border-brand-gold font-bold shadow'
                : darkMode
                  ? 'border-brand-gold/10 hover:border-brand-gold/30 text-brand-ivory/70 hover:text-brand-ivory'
                  : 'border-brand-blue/10 hover:border-brand-blue/30 text-brand-blue/70 hover:text-brand-blue'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* The Interactive Timeline */}
      <div className="relative max-w-3xl mx-auto pl-6 sm:pl-0">
        {/* Central Vertical Line */}
        <div className="absolute left-0 sm:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand-gold via-brand-gold/40 to-transparent transform sm:-translate-x-1/2 pointer-events-none" />

        <div className="space-y-12 relative">
          <AnimatePresence mode="popLayout">
            {filteredMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={`${milestone.brand}-${milestone.year}-${idx}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`relative flex flex-col sm:flex-row items-stretch ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Node */}
                  <div className="absolute left-[-24px] sm:left-1/2 top-4 w-5 h-5 rounded-full border-2 border-brand-gold bg-brand-charcoal flex items-center justify-center transform sm:-translate-x-1/2 z-10 shadow-lg group-hover:scale-125 transition-transform duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  </div>

                  {/* Spacer or Card Container depending on side */}
                  <div className="w-full sm:w-1/2 pr-0 sm:pr-8 sm:pl-0 pl-4">
                    {/* Content Card */}
                    <div className={`p-5 rounded-xl border transition-all duration-300 group ${
                      isEven ? 'sm:text-right' : 'sm:text-left'
                    } ${
                      darkMode
                        ? 'bg-black/30 border-brand-gold/10 hover:border-brand-gold/30 hover:bg-black/50'
                        : 'bg-brand-blue/5 border-brand-blue/10 hover:border-brand-blue/20 hover:bg-brand-blue/10'
                    }`}>
                      {/* Year badge */}
                      <span className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold text-brand-gold px-2.5 py-1 rounded bg-brand-gold/10 mb-3 ${
                        isEven ? 'sm:flex-row-reverse' : ''
                      }`}>
                        <Calendar className="w-3.5 h-3.5" />
                        <span>AN {milestone.year}</span>
                      </span>

                      {/* Brand & Title */}
                      <div className="mb-2">
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-brand-gold/80">
                          {milestone.brand}
                        </span>
                        <h4 className="font-display font-semibold text-lg sm:text-xl tracking-wide group-hover:text-brand-gold transition-colors duration-200">
                          {milestone.title}
                        </h4>
                      </div>

                      {/* Description */}
                      <p className={`text-xs leading-relaxed ${
                        darkMode ? 'text-brand-ivory/70' : 'text-brand-blue/70'
                      }`}>
                        {milestone.description}
                      </p>

                      {/* Decorative corner accent */}
                      <div className={`hidden sm:flex mt-4 items-center gap-1 text-[10px] font-mono tracking-wider opacity-50 group-hover:opacity-100 transition-opacity duration-300 ${
                        isEven ? 'justify-start' : 'justify-end'
                      }`}>
                        <span>SAVOIR-FAIRE</span>
                        {getDecorativeIcon(milestone.year)}
                      </div>
                    </div>
                  </div>

                  {/* Empty space filler for desktop alignment */}
                  <div className="hidden sm:block w-1/2" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Micro stats banner for timeline */}
      <div className="mt-16 pt-8 border-t border-brand-gold/10 text-center font-mono text-xs text-brand-gold/80 flex flex-wrap justify-center gap-8">
        <div>🛡️ ARCHIVES CERTIFIÉES DEPUIS LE XVe SIÈCLE</div>
        <div>🏆 EXPOSITIONS UNIVERSELLES : 1855, 1889</div>
        <div>📜 HISTOIRE INTÉGRALE DES GRANDES MARQUES</div>
      </div>
    </div>
  );
}
