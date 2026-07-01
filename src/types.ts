export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'champagne' | 'wine' | 'spirit' | 'beer' | 'soft';
  description: string;
  history: string;
  foundedYear: number;
  origin: string;
  price: number;
  image: string;
  millesime: string;
  alcoholByVol: number;
  volume: string;
  isFeatured: boolean;
  brandColor: string;
  glassFrost?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Brand {
  id: string;
  name: string;
  founded: number;
  origin: string;
  color: string;
  description: string;
  logo: string;
}

export interface HistoricalMilestone {
  year: number;
  brand: string;
  title: string;
  description: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'completed';
  createdAt: string;
  deliveryMethod: string;
}
