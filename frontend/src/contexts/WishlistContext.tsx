import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

interface WishlistContextType {
  favorites: Product[];
  addToFavorites: (product: Product) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: Product) => void;
  totalFavorites: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, token } = useAuth();
  const { t } = useTranslation();
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

  const [favorites, setFavorites] = useState<Product[]>(() => {
    const saved = localStorage.getItem('reluxe-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('reluxe-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Sync from backend when authenticated (admin / logged-in user).
  useEffect(() => {
    if (!isAuthenticated || !token) return;

    const fetchFavorites = async () => {
      try {
        const response = await fetch(`${API_URL}/favorites`, {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data)) {
            setFavorites(data);
          }
        }
      } catch (error) {
        console.error('Error fetching favorites', error);
      }
    };

    fetchFavorites();
  }, [isAuthenticated, token]);

  const addToFavorites = (product: Product) => {
    if (!favorites.find(p => p.id === product.id)) {
      setFavorites([...favorites, product]);
    }
  };

  const removeFromFavorites = (productId: string) => {
    setFavorites(favorites.filter(p => p.id !== productId));
  };

  const isFavorite = (productId: string) => {
    return favorites.some(p => p.id === productId);
  };

  const toggleFavorite = async (product: Product) => {
    // If authenticated, use backend persistence, otherwise fallback to local-only.
    if (isAuthenticated && token) {
      try {
        const response = await fetch(`${API_URL}/favorites/toggle`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ product_id: product.id }),
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data)) {
            setFavorites(data);
          }
        } else {
          toast.error(t('wishlist.toast.error'));
        }
      } catch (error) {
        console.error('Error toggling favorite', error);
        toast.error(t('wishlist.toast.network_error'));
      }
      return;
    }

    // Guest mode (localStorage only)
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  return (
    <WishlistContext.Provider value={{ 
      favorites, 
      addToFavorites, 
      removeFromFavorites, 
      isFavorite, 
      toggleFavorite,
      totalFavorites: favorites.length 
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
