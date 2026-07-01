import { useState } from 'react';
import { Product, Order } from '../types';
import { STATISTICS_DATA } from '../data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Trash2, ShieldCheck, RefreshCw, Layers, DollarSign, Archive, Users, PackageOpen, ToggleLeft, ToggleRight } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: 'pending' | 'preparing' | 'completed') => void;
  onDeleteOrder: (orderId: string) => void;
  onToggleProductAvailability: (productId: string) => void;
  disabledProductIds: string[];
  darkMode: boolean;
}

export default function AdminDashboard({
  products,
  orders,
  onUpdateOrderStatus,
  onDeleteOrder,
  onToggleProductAvailability,
  disabledProductIds,
  darkMode,
}: AdminDashboardProps) {
  const [selectedStatPeriod, setSelectedStatPeriod] = useState<'daily' | 'monthly'>('monthly');

  // Compute stats on the fly
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeProductsCount = products.length - disabledProductIds.length;
  const uniqueBrandsCount = Array.from(new Set(products.map(p => p.brand))).length;

  // Pie chart data: categories distribution
  const categoryCounts = products.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = [
    { name: 'Champagnes', value: categoryCounts['champagne'] || 0, color: '#D4AF37' },
    { name: 'Vins', value: categoryCounts['wine'] || 0, color: '#5C061C' },
    { name: 'Spiritueux', value: categoryCounts['spirit'] || 0, color: '#8B1A2A' },
    { name: 'Bières', value: categoryCounts['beer'] || 0, color: '#E8C94F' },
    { name: 'Élixirs/Softs', value: categoryCounts['soft'] || 0, color: '#F40009' },
  ].filter(item => item.value > 0);

  // Bar chart data: simulated sales trends
  const barData = [
    { label: 'Moët & Chandon', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Moët & Chandon')).length * 2 + 1, ca: 490 },
    { label: 'Rémy Martin', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Rémy Martin')).length + 1, ca: 3200 },
    { label: 'Guinness', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Guinness')).length * 5 + 3, ca: 45 },
    { label: 'Coca-Cola', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Coca-Cola')).length * 4 + 2, ca: 16 },
    { label: 'Château Margaux', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Château Margaux')).length + 1, ca: 980 },
    { label: 'Jack Daniel\'s', reservations: orders.filter(o => o.items.some(i => i.product.brand === 'Jack Daniel\'s')).length * 2 + 1, ca: 104 },
  ];

  return (
    <div className={`p-6 sm:p-10 rounded-2xl border transition-all duration-300 ${
      darkMode 
        ? 'bg-brand-charcoal border-brand-gold/15 text-brand-ivory' 
        : 'bg-white border-brand-blue/10 text-brand-blue'
    }`}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-gold/10 pb-6 mb-8">
        <div>
          <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-1">
            CONSOLE ADMINISTRATIVE DE COMMANDE EN LIGNE
          </span>
          <h2 className="font-display font-bold text-3xl text-brand-gold tracking-wide">
            Tableau de Bord du Kiosque
          </h2>
        </div>
        
        {/* Live indicator */}
        <div className="flex items-center gap-2 font-mono text-xs text-brand-gold bg-brand-gold/10 px-3 py-1.5 rounded border border-brand-gold/25 self-start">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-gold"></span>
          </span>
          <span>FLUX EN DIRECT CERTIFIÉ</span>
        </div>
      </div>

      {/* Grid of counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Metric 1 */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/30">
          <div className="flex items-center justify-between text-brand-gold mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider">Chiffre d'Affaires</span>
            <DollarSign className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl sm:text-2xl text-brand-gold tracking-wide block">
            {totalRevenue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest opacity-60 block mt-1">
            Simulé en Temps Réel
          </span>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/30">
          <div className="flex items-center justify-between text-brand-gold mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider">Réservations Totales</span>
            <PackageOpen className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl sm:text-2xl text-brand-gold tracking-wide block">
            {orders.length} commandes
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest opacity-60 block mt-1">
            Mises à jour instantanées
          </span>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/30">
          <div className="flex items-center justify-between text-brand-gold mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider">Flacons Actifs</span>
            <Archive className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl sm:text-2xl text-brand-gold tracking-wide block">
            {activeProductsCount} / {products.length} réf.
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest opacity-60 block mt-1">
            En Stock / Hors Stock
          </span>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/30">
          <div className="flex items-center justify-between text-brand-gold mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider">Marques Référencées</span>
            <Layers className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-xl sm:text-2xl text-brand-gold tracking-wide block">
            {uniqueBrandsCount} Distilleries
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest opacity-60 block mt-1">
            Patrimoine Historique Mondial
          </span>
        </div>
      </div>

      {/* Grid of Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {/* Category distribution Pie Chart */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/20">
          <h3 className="font-display font-semibold text-lg text-brand-gold mb-4 flex items-center gap-2">
            <span>📊</span>
            <span>Répartition du Catalogue par Catégorie</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0D0D0D', 
                    borderColor: '#E8C94F', 
                    borderRadius: '8px',
                    color: '#F8F6F0',
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }} 
                />
                <Legend 
                  wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }}
                  formatter={(value, entry: any) => <span className="text-brand-gold">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reservation and Revenue trends Bar Chart */}
        <div className="p-5 rounded-xl border border-brand-gold/10 bg-black/20">
          <h3 className="font-display font-semibold text-lg text-brand-gold mb-4 flex items-center gap-2">
            <span>📈</span>
            <span>Intérêt des Réservants par Grande Maison</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(232, 201, 79, 0.05)" />
                <XAxis dataKey="label" stroke="#E8C94F" style={{ fontSize: '9px', fontFamily: 'monospace' }} />
                <YAxis stroke="#E8C94F" style={{ fontSize: '9px', fontFamily: 'monospace' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0D0D0D',
                    borderColor: '#E8C94F',
                    borderRadius: '8px',
                    color: '#F8F6F0',
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}
                />
                <Bar dataKey="reservations" name="Réservations Simulées" fill="#E8C94F" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Orders Manager & Stock controller */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Manage Stock Availability */}
        <div className="lg:col-span-1 p-5 rounded-xl border border-brand-gold/10 bg-black/20">
          <h3 className="font-display font-semibold text-lg text-brand-gold mb-4 flex items-center gap-1.5">
            <span>🛠️</span>
            <span>Contrôle des Stocks</span>
          </h3>
          <p className="text-[11px] opacity-75 mb-4 leading-relaxed">
            Activez ou désactivez instantanément la vente des bouteilles d'exception. Utile pour simuler des ruptures de stock d'époque.
          </p>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {products.map((p) => {
              const isDisabled = disabledProductIds.includes(p.id);
              return (
                <div key={p.id} className="flex items-center justify-between p-2 rounded bg-black/30 border border-brand-gold/5 text-xs">
                  <div className="min-w-0 pr-2">
                    <span className="block font-mono text-[9px] text-brand-gold">{p.brand}</span>
                    <span className="font-medium block truncate">{p.name}</span>
                  </div>
                  <button
                    onClick={() => onToggleProductAvailability(p.id)}
                    className="text-brand-gold hover:opacity-80 p-1"
                    title={isDisabled ? "Remettre en stock" : "Marquer comme en rupture"}
                  >
                    {isDisabled ? (
                      <ToggleLeft className="w-8 h-8 text-red-500" />
                    ) : (
                      <ToggleRight className="w-8 h-8 text-green-500" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Columns: Active Orders List */}
        <div className="lg:col-span-2 p-5 rounded-xl border border-brand-gold/10 bg-black/20">
          <h3 className="font-display font-semibold text-lg text-brand-gold mb-4 flex items-center gap-1.5">
            <span>🛒</span>
            <span>Gestion des Réservations Client ({orders.length})</span>
          </h3>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {orders.length === 0 ? (
              <div className="text-center py-10 font-mono text-xs opacity-60">
                Aucune réservation enregistrée à cette heure. Faites un achat simulé via le panier !
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="p-4 rounded-lg bg-black/40 border border-brand-gold/15 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-gold/10 pb-2 mb-2">
                    <div>
                      <span className="font-mono text-brand-gold font-bold text-sm">{order.id}</span>
                      <span className="font-mono text-[9px] opacity-60 ml-2">({order.createdAt})</span>
                    </div>
                    
                    {/* Status badges */}
                    <div className="flex items-center gap-1.5">
                      <select
                        value={order.status}
                        onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                        className="bg-black text-brand-gold border border-brand-gold/20 rounded px-2 py-1 text-[10px] font-mono"
                      >
                        <option value="pending">⏳ En attente</option>
                        <option value="preparing">🍷 En Préparation</option>
                        <option value="completed">🛡️ Validée & Livrée</option>
                      </select>
                      
                      <button
                        onClick={() => onDeleteOrder(order.id)}
                        className="p-1 text-brand-bordeaux hover:text-red-500 hover:bg-red-500/10 rounded"
                        title="Archiver la réservation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-[10px] font-mono text-brand-gold/80 mb-3">
                    <div>
                      <span className="opacity-60 uppercase block">Client :</span>
                      <span className="font-sans text-brand-ivory">{order.customerName}</span>
                    </div>
                    <div>
                      <span className="opacity-60 uppercase block">Contact :</span>
                      <span className="font-sans text-brand-ivory">{order.customerPhone}</span>
                    </div>
                    <div>
                      <span className="opacity-60 uppercase block">Retrait/Livraison :</span>
                      <span className="font-sans text-brand-ivory capitalize">{order.deliveryMethod}</span>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="bg-black/20 p-2 rounded border border-brand-gold/5 space-y-1">
                    {order.items.map((it) => (
                      <div key={it.product.id} className="flex justify-between items-center text-[11px]">
                        <span className="opacity-90">{it.product.name} (x{it.quantity})</span>
                        <span className="font-mono text-brand-gold font-semibold">{(it.product.price * it.quantity).toFixed(2)} €</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center border-t border-brand-gold/10 pt-2 font-bold font-display text-xs text-brand-gold mt-2">
                      <span>Total Réservation :</span>
                      <span>{order.total.toFixed(2)} €</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
