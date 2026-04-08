import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WishlistItem } from '../types';

interface WishlistStore {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getItems: () => WishlistItem[];
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (productId: string) => {
        set((state) => {
          const exists = state.items.some((item) => item.productId === productId);
          if (exists) return state;
          
          return {
            items: [...state.items, { productId, addedAt: new Date().toISOString() }],
          };
        });
      },
      
      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },
      
      isInWishlist: (productId: string) => {
        const state = get();
        return state.items.some((item) => item.productId === productId);
      },
      
      getItems: () => {
        const state = get();
        return state.items;
      },
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
