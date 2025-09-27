export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'yoga' | 'running' | 'gym';
  colors: string[];
  sizes: string[];
  brand: string;
  rating: number;
  inStock: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentInfo: {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardHolderName: string;
  };
}

export interface ProductFilters {
  category?: 'yoga' | 'running' | 'gym';
  colors: string[];
  sizes: string[];
  priceRange: [number, number];
  brands: string[];
  inStock?: boolean;
  rating?: number;
}

export interface SortOption {
  value: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'name';
  label: string;
}

export interface VoiceCommand {
  intent: 'navigation' | 'filter' | 'product' | 'cart' | 'form' | 'general';
  action: string;
  entities: Record<string, string | number | boolean>;
  confidence: number;
}

export interface VoiceState {
  isListening: boolean;
  isProcessing: boolean;
  lastCommand: string;
  error: string | null;
  isSupported: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  userInfo: UserInfo;
  orderDate: Date;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}