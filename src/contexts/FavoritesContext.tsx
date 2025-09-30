import React, { createContext, useContext, useState, useEffect } from 'react';
import { Song } from '@/types/music';
import { toast } from '@/hooks/use-toast';

interface FavoritesContextType {
  favorites: Song[];
  addToFavorites: (song: Song) => void;
  removeFromFavorites: (songId: string) => void;
  isFavorite: (songId: string) => boolean;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Song[]>(() => {
    const saved = localStorage.getItem('songflow-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('songflow-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (song: Song) => {
    if (!isFavorite(song.id)) {
      setFavorites(prev => [...prev, song]);
      toast({
        title: "Added to Favorites",
        description: `${song.title} by ${song.artist}`,
      });
    }
  };

  const removeFromFavorites = (songId: string) => {
    setFavorites(prev => prev.filter(song => song.id !== songId));
    toast({
      title: "Removed from Favorites",
      description: "Song removed from your favorites",
    });
  };

  const isFavorite = (songId: string) => {
    return favorites.some(song => song.id === songId);
  };

  const clearFavorites = () => {
    setFavorites([]);
    toast({
      title: "Favorites Cleared",
      description: "All songs removed from favorites",
    });
  };

  const value: FavoritesContextType = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}