import { create } from 'zustand';
import type { Product } from '@/types';

interface UIState {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  // Demo cart / last recommendation for cross-page sharing
  lastRecommendation: {
    productName: string;
    size: string;
    confidence: number;
  } | null;
  setLastRecommendation: (rec: UIState['lastRecommendation']) => void;
  // Wishlist stored locally for demo
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  demoProducts: Product[];
  setDemoProducts: (products: Product[]) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  commandOpen: false,
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  mobileNavOpen: false,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  lastRecommendation: null,
  setLastRecommendation: (lastRecommendation) => set({ lastRecommendation }),
  wishlist: [],
  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),
  demoProducts: [],
  setDemoProducts: (demoProducts) => set({ demoProducts }),
}));
