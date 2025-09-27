import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, UserInfo, ProductFilters, VoiceState, Product } from '@/types';

interface CartStore {
  items: CartItem[];
  total: number;
  addItem: (product: Product, quantity: number, selectedSize: string, selectedColor: string) => void;
  removeItem: (productId: string, selectedSize: string, selectedColor: string) => void;
  updateQuantity: (productId: string, selectedSize: string, selectedColor: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

interface UserStore {
  userInfo: Partial<UserInfo>;
  updateUserInfo: (info: Partial<UserInfo>) => void;
  clearUserInfo: () => void;
}

interface FilterStore {
  filters: ProductFilters;
  sortBy: string;
  updateFilters: (newFilters: Partial<ProductFilters>) => void;
  updateSort: (sortBy: string) => void;
  clearFilters: () => void;
}

interface VoiceStore {
  voiceState: VoiceState;
  updateVoiceState: (state: Partial<VoiceState>) => void;
  setListening: (listening: boolean) => void;
  setProcessing: (processing: boolean) => void;
  setError: (error: string | null) => void;
  setLastCommand: (command: string) => void;
}

// Cart Store
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      
      addItem: (product, quantity, selectedSize, selectedColor) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          item => 
            item.product.id === product.id && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );

        let newItems: CartItem[];
        if (existingItemIndex >= 0) {
          newItems = [...items];
          newItems[existingItemIndex].quantity += quantity;
        } else {
          newItems = [...items, { product, quantity, selectedSize, selectedColor }];
        }

        const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        set({ items: newItems, total });
      },

      removeItem: (productId, selectedSize, selectedColor) => {
        const items = get().items;
        const newItems = items.filter(
          item => !(
            item.product.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
          )
        );
        const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        set({ items: newItems, total });
      },

      updateQuantity: (productId, selectedSize, selectedColor, quantity) => {
        const items = get().items;
        const newItems = items.map(item => {
          if (
            item.product.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
          ) {
            return { ...item, quantity: Math.max(0, quantity) };
          }
          return item;
        }).filter(item => item.quantity > 0);

        const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        set({ items: newItems, total });
      },

      clearCart: () => set({ items: [], total: 0 }),

      getItemCount: () => {
        const items = get().items;
        return items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

// User Store
export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      userInfo: {},
      
      updateUserInfo: (info) => set((state) => ({
        userInfo: { ...state.userInfo, ...info }
      })),

      clearUserInfo: () => set({ userInfo: {} }),
    }),
    {
      name: 'user-storage',
    }
  )
);

// Filter Store
export const useFilterStore = create<FilterStore>((set) => ({
  filters: {
    colors: [],
    sizes: [],
    priceRange: [0, 1000],
    brands: [],
  },
  sortBy: 'newest',

  updateFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),

  updateSort: (sortBy) => set({ sortBy }),

  clearFilters: () => set({
    filters: {
      colors: [],
      sizes: [],
      priceRange: [0, 1000],
      brands: [],
    }
  }),
}));

// Voice Store
export const useVoiceStore = create<VoiceStore>((set) => ({
  voiceState: {
    isListening: false,
    isProcessing: false,
    lastCommand: '',
    error: null,
    isSupported: false,
  },

  updateVoiceState: (state) => set((current) => ({
    voiceState: { ...current.voiceState, ...state }
  })),

  setListening: (listening) => set((state) => ({
    voiceState: { ...state.voiceState, isListening: listening }
  })),

  setProcessing: (processing) => set((state) => ({
    voiceState: { ...state.voiceState, isProcessing: processing }
  })),

  setError: (error) => set((state) => ({
    voiceState: { ...state.voiceState, error }
  })),

  setLastCommand: (command) => set((state) => ({
    voiceState: { ...state.voiceState, lastCommand: command }
  })),
}));