import React, { useState } from 'react';
import { Search, Music, Heart, ListMusic, TrendingUp, Grid, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { musicApi } from '@/services/musicApi';
import { Song } from '@/types/music';

interface NavbarProps {
  onSearch: (results: Song[]) => void;
  onViewChange: (view: 'search' | 'trending' | 'favorites' | 'genres') => void;
  currentView: string;
}

export function Navbar({ onSearch, onViewChange, currentView }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const results = await musicApi.searchSongs(searchQuery);
      onSearch(results.songs);
      onViewChange('search');
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary rounded-lg glow">
                <Music className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold gradient-text">SongFlow</span>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search songs, artists, albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-secondary/50 border-border/50 focus:border-primary transition-colors"
                disabled={isSearching}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>

          {/* Navigation Items */}
          <div className="flex items-center space-x-2">
            <Button
              variant={currentView === 'trending' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('trending')}
              className="hidden sm:flex"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </Button>
            <Button
              variant={currentView === 'genres' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('genres')}
              className="hidden sm:flex"
            >
              <Grid className="w-4 h-4 mr-2" />
              Genres
            </Button>
            <Button
              variant={currentView === 'favorites' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewChange('favorites')}
            >
              <Heart className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Favorites</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}