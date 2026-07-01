import React, { useState } from 'react';
import { CartItem, Product, Order } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, Sparkles, CheckCircle, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (customerDetails: { name: string; email: string; phone: string; deliveryMethod: string }, couponDiscount: number) => void;
  darkMode: boolean;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  darkMode,
}: CartSidebarProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // decimal e.g. 0.15 for 15%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Checkout form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('retrait'); // retrait (pickup) or livraison (delivery)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState<any>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'EST1759') {
      setAppliedDiscount(0.15); // 15% discount for Guinness founded year reference
      setPromoSuccess('Code EST1759 appliqué : -15% sur votre sélection de prestige !');
    } else if (cleanCode === 'PRESTIGE') {
      setAppliedDiscount(0.10); // 10% discount
      setPromoSuccess('Code PRESTIGE appliqué : -10% de réduction royale !');
    } else if (cleanCode === '') {
      setPromoError('Veuillez entrer un code.');
    } else {
      setPromoError('Code invalide. Essayez "EST1759" ou "PRESTIGE".');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database insertion and confirmation delay
    setTimeout(() => {
      const generatedOrderId = 'CMD-' + Math.floor(Math.random() * 90000 + 10000);
      const newOrder = {
        id: generatedOrderId,
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
        items: [...cartItems],
        total: total,
        status: 'pending',
        createdAt: new Date().toLocaleDateString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setPlacedOrderDetails(newOrder);
      onCheckout({ name: fullName, email, phone, deliveryMethod }, appliedDiscount);
      setIsSubmitting(false);
      setShowSuccessScreen(true);
    }, 1200);
  };

  const handleResetSuccess = () => {
    setShowSuccessScreen(false);
    setPlacedOrderDetails(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setPromoCode('');
    setAppliedDiscount(0);
    setPromoSuccess('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={showSuccessScreen ? handleResetSuccess : onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Sliding Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`w-screen max-w-md border-l flex flex-col justify-between shadow-2xl ${
                darkMode 
                  ? 'bg-brand-charcoal text-brand-ivory border-brand-gold/15' 
                  : 'bg-white text-brand-blue border-brand-blue/15'
              }`}
            >
              {/* Header */}
              <div className="p-6 border-b border-brand-gold/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-brand-gold/30 bg-brand-gold/10 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-brand-gold" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg tracking-wide">
                      Votre Réservation
                    </h2>
                    <p className="font-mono text-[9px] text-brand-gold/80 tracking-widest uppercase">
                      Kiosque d'Exception
                    </p>
                  </div>
                </div>
                <button
                  onClick={showSuccessScreen ? handleResetSuccess : onClose}
                  className="p-1.5 rounded-full hover:bg-brand-gold/10 text-brand-gold/80 hover:text-brand-gold"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Content */}
              {showSuccessScreen ? (
                /* SUCCESS SCREEN */
                <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                  >
                    <div className="inline-flex p-4 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 mb-4">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                  </motion.div>

                  <h3 className="font-display font-bold text-2xl text-brand-gold mb-2">
                    Réservation Confirmée !
                  </h3>
                  <p className="text-xs max-w-xs mb-6 opacity-80">
                    Votre commande <span className="font-mono text-brand-gold font-bold">{placedOrderDetails?.id}</span> a été enregistrée avec succès. Un reçu d'achat historique a été simulé.
                  </p>

                  {/* Receipt block */}
                  <div className="w-full text-left rounded-lg bg-black/40 border border-brand-gold/10 p-4 font-mono text-xs mb-6">
                    <div className="border-b border-brand-gold/10 pb-2 mb-2 text-center text-brand-gold text-[10px] uppercase tracking-wider">
                      ★ Reçu Officiel du Kiosque ★
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="opacity-60">Client:</span>
                      <span className="font-sans font-medium">{placedOrderDetails?.customerName}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="opacity-60">Méthode:</span>
                      <span className="capitalize font-sans font-medium">{placedOrderDetails?.deliveryMethod}</span>
                    </div>
                    <div className="flex justify-between mb-3 pb-1 border-b border-brand-gold/5">
                      <span className="opacity-60">Date:</span>
                      <span>{placedOrderDetails?.createdAt}</span>
                    </div>
                    <div className="space-y-1 mb-3">
                      {placedOrderDetails?.items.map((item: any) => (
                        <div key={item.product.id} className="flex justify-between text-[11px]">
                          <span className="truncate max-w-[200px]">{item.product.name} x{item.quantity}</span>
                          <span>{(item.product.price * item.quantity).toFixed(2)} €</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between border-t border-brand-gold/10 pt-2 text-brand-gold font-bold text-sm">
                      <span>TOTAL:</span>
                      <span>{placedOrderDetails?.total.toFixed(2)} €</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-brand-gold/75 mb-6 italic">
                    Présentez ce reçu au kiosque lors du retrait ou attendez notre livreur certifié.
                  </p>

                  <button
                    onClick={handleResetSuccess}
                    className="w-full py-3 rounded-lg bg-brand-gold text-brand-charcoal font-sans font-semibold text-xs tracking-wider uppercase transition-colors hover:bg-brand-gold/90 shadow"
                  >
                    Retourner à la boutique
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                /* EMPTY STATE */
                <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
                  <span className="text-4xl mb-4">🍾</span>
                  <h3 className="font-display font-medium text-lg text-brand-gold/80 mb-1">
                    Votre panier est vide
                  </h3>
                  <p className="text-xs opacity-75 max-w-xs">
                    Découvrez notre collection de boissons d'exception et réservez des pièces d'histoire mondiale.
                  </p>
                </div>
              ) : (
                /* ACTIVE CART */
                <div className="flex-1 flex flex-col justify-between overflow-hidden">
                  {/* Item list */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3 p-3 rounded-lg bg-black/20 border border-brand-gold/5 hover:border-brand-gold/20 transition-all duration-200"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div className="flex-grow min-w-0">
                          <h4 className="font-display font-medium text-sm truncate">
                            {item.product.name}
                          </h4>
                          <span className="block font-mono text-[10px] text-brand-gold">
                            {item.product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                          </span>
                        </div>

                        {/* Plus Minus Quantity */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 rounded bg-black/40 border border-brand-gold/10 hover:border-brand-gold/30 text-brand-gold"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded bg-black/40 border border-brand-gold/10 hover:border-brand-gold/30 text-brand-gold"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1 ml-1 text-brand-bordeaux hover:text-red-500 rounded hover:bg-red-500/10"
                            title="Supprimer du panier"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary & Checkout Form Section */}
                  <div className={`p-6 border-t ${darkMode ? 'bg-black/50 border-brand-gold/10' : 'bg-gray-50 border-gray-200'} space-y-4 overflow-y-auto max-h-[50%]`}>
                    {/* Promo Code Form */}
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-grow">
                        <input
                          type="text"
                          placeholder="CODE PROMO (ex: EST1759)"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="w-full px-3 py-2 border rounded-lg font-mono text-xs uppercase bg-black/20 border-brand-gold/20 focus:outline-none focus:border-brand-gold text-brand-gold placeholder-brand-gold/40"
                        />
                        <Ticket className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-brand-gold/40 pointer-events-none" />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-brand-gold text-brand-charcoal text-xs font-bold rounded-lg hover:bg-brand-gold/90 transition-colors uppercase"
                      >
                        Appliquer
                      </button>
                    </form>
                    
                    {promoError && <p className="text-red-400 font-mono text-[10px] mt-1">{promoError}</p>}
                    {promoSuccess && <p className="text-green-400 font-mono text-[10px] mt-1">{promoSuccess}</p>}

                    {/* Cost Calculations */}
                    <div className="space-y-1.5 border-b border-brand-gold/10 pb-3 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="opacity-75">Sous-total :</span>
                        <span>{subtotal.toFixed(2)} €</span>
                      </div>
                      {appliedDiscount > 0 && (
                        <div className="flex justify-between text-green-400">
                          <span>Remise Promo ({(appliedDiscount * 100)}%) :</span>
                          <span>-{discountAmount.toFixed(2)} €</span>
                        </div>
                      )}
                      <div className="flex justify-between font-display text-sm font-bold text-brand-gold pt-1.5 border-t border-brand-gold/5">
                        <span>Total estimé :</span>
                        <span>{total.toFixed(2)} €</span>
                      </div>
                    </div>

                    {/* Checkout Details form */}
                    <form onSubmit={handleFormSubmit} className="space-y-3 pt-2">
                      <h4 className="font-display font-medium text-xs tracking-wider uppercase text-brand-gold/80 flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Informations de Réservation</span>
                      </h4>

                      <div>
                        <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">Nom complet *</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Jean Dupont"
                          className="w-full px-3 py-1.5 rounded bg-black/20 border border-brand-gold/25 focus:outline-none focus:border-brand-gold text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">Email *</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="dupont@example.com"
                            className="w-full px-3 py-1.5 rounded bg-black/20 border border-brand-gold/25 focus:outline-none focus:border-brand-gold text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">Téléphone *</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="06 12 34 56 78"
                            className="w-full px-3 py-1.5 rounded bg-black/20 border border-brand-gold/25 focus:outline-none focus:border-brand-gold text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">Type de Récupération</label>
                        <div className="grid grid-cols-2 gap-2 mt-1">
                          <button
                            type="button"
                            onClick={() => setDeliveryMethod('retrait')}
                            className={`py-1.5 text-center text-xs rounded border font-sans font-medium transition-colors ${
                              deliveryMethod === 'retrait'
                                ? 'bg-brand-gold text-brand-charcoal border-brand-gold'
                                : 'bg-black/30 border-brand-gold/15 text-brand-gold hover:bg-black/50'
                            }`}
                          >
                            Retrait au Kiosque
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeliveryMethod('livraison')}
                            className={`py-1.5 text-center text-xs rounded border font-sans font-medium transition-colors ${
                              deliveryMethod === 'livraison'
                                ? 'bg-brand-gold text-brand-charcoal border-brand-gold'
                                : 'bg-black/30 border-brand-gold/15 text-brand-gold hover:bg-black/50'
                            }`}
                          >
                            Livraison Lounge
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-2 py-3 rounded-lg bg-brand-gold text-brand-charcoal font-sans font-bold text-xs tracking-wider uppercase transition-colors hover:bg-brand-gold/90 shadow flex items-center justify-center gap-1.5"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin text-sm">⏳</span>
                            <span>Enregistrement légendaire...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Valider la Commande d'Art ({total.toFixed(2)} €)</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
