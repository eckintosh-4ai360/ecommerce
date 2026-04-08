import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedFilter {
  id: string;
  name: string;
  filters: {
    categories?: string[];
    priceRange?: [number, number];
    ratings?: number[];
    inStock?: boolean;
    tags?: string[];
  };
  createdAt: string;
}

interface FilterStore {
  savedFilters: SavedFilter[];
  currentFilters: SavedFilter['filters'];
  addSavedFilter: (name: string, filters: SavedFilter['filters']) => void;
  removeSavedFilter: (id: string) => void;
  applySavedFilter: (id: string) => void;
  updateCurrentFilters: (filters: SavedFilter['filters']) => void;
  clearCurrentFilters: () => void;
}

export const useFilterStore = create<FilterStore>()(
  persist(
    (set, get) => ({
      savedFilters: [
        {
          id: '1',
          name: 'Affordable Fashion',
          filters: {
            categories: ['fashion'],
            priceRange: [0, 500],
          },
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Premium Electronics',
          filters: {
            categories: ['electronics'],
            priceRange: [1000, 10000],
            ratings: [4, 5],
          },
          createdAt: new Date().toISOString(),
        },
      ],
      currentFilters: {},

      addSavedFilter: (name, filters) => {
        const newFilter: SavedFilter = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          filters,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          savedFilters: [...state.savedFilters, newFilter],
        }));
      },

      removeSavedFilter: (id) => {
        set((state) => ({
          savedFilters: state.savedFilters.filter((f) => f.id !== id),
        }));
      },

      applySavedFilter: (id) => {
        const filter = get().savedFilters.find((f) => f.id === id);
        if (filter) {
          set({ currentFilters: filter.filters });
        }
      },

      updateCurrentFilters: (filters) => {
        set({ currentFilters: filters });
      },

      clearCurrentFilters: () => {
        set({ currentFilters: {} });
      },
    }),
    {
      name: 'filter-storage',
    }
  )
);
