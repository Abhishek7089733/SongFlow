import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { MusicPlayer } from '@/components/MusicPlayer';
import { SongList } from '@/components/SongList';
import { GenreGrid } from '@/components/GenreGrid';
import { Hero } from '@/components/Hero';
import { musicApi } from '@/services/musicApi';
import { Song } from '@/types/music';
import { useFavorites } from '@/contexts/FavoritesContext';
import { usePlayer } from '@/contexts/PlayerContext';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const [currentView, setCurrentView] = useState<'search' | 'trending' | 'favorites' | 'genres'>('trending');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([]);
  const [genreSongs, setGenreSongs] = useState<Song[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { favorites } = useFavorites();
  const { currentSong } = usePlayer();

  useEffect(() => {
    loadTrendingSongs();
  }, []);

  const loadTrendingSongs = async () => {
    setIsLoading(true);
    try {
      const charts = await musicApi.getTopCharts();
      setTrendingSongs(charts.songs);
    } catch (error) {
      console.error('Error loading trending songs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (results: Song[]) => {
    setSearchResults(results);
    setCurrentView('search');
  };

  const handleGenreSelect = async (genre: string) => {
    setIsLoading(true);
    setSelectedGenre(genre);
    try {
      const songs = await musicApi.getSongsByGenre(genre);
      setGenreSongs(songs);
      setCurrentView('genres');
    } catch (error) {
      console.error('Error loading genre songs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      );
    }

    switch (currentView) {
      case 'search':
        return (
          <SongList
            songs={searchResults}
            title="Search Results"
            emptyMessage="No songs found. Try searching for something else."
          />
        );
      case 'favorites':
        return (
          <SongList
            songs={favorites}
            title="Your Favorites"
            emptyMessage="No favorites yet. Start adding songs you love!"
          />
        );
      case 'genres':
        if (selectedGenre && genreSongs.length > 0) {
          return (
            <SongList
              songs={genreSongs}
              title={`${selectedGenre.charAt(0).toUpperCase() + selectedGenre.slice(1)} Songs`}
            />
          );
        }
        return (
          <div>
            <h2 className="text-2xl font-bold gradient-text mb-6">Browse by Genre</h2>
            <GenreGrid onGenreSelect={handleGenreSelect} />
          </div>
        );
      case 'trending':
      default:
        return (
          <>
            <Hero />
            <SongList
              songs={trendingSongs}
              title="Trending Now"
              showChart
              emptyMessage="Loading trending songs..."
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        onSearch={handleSearch}
        onViewChange={setCurrentView}
        currentView={currentView}
      />
      
      <main className={`pt-20 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto ${
        currentSong ? 'pb-32' : 'pb-8'
      }`}>
        <div className="animate-in">
          {renderContent()}
        </div>
      </main>

      <MusicPlayer />
    </div>
  );
};

export default Index;
