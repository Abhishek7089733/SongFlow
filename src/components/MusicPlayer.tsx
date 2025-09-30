import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Heart,
  ListMusic,
  ChevronUp,
} from 'lucide-react';
import { usePlayer } from '@/contexts/PlayerContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { formatDuration } from '@/utils/formatters';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    volume,
    queue,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    removeFromQueue,
  } = usePlayer();
  
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const [showVolume, setShowVolume] = useState(false);

  if (!currentSong) {
    return null;
  }

  const progress = currentSong.duration > 0 
    ? (currentTime / currentSong.duration) * 100 
    : 0;

  const handleFavorite = () => {
    if (isFavorite(currentSong.id)) {
      removeFromFavorites(currentSong.id);
    } else {
      addToFavorites(currentSong);
    }
  };

  const handleSeek = (value: number[]) => {
    const newTime = (value[0] / 100) * currentSong.duration;
    seek(newTime);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 player-gradient glass-card border-t border-border/50">
      <div className="max-w-screen-2xl mx-auto px-4 py-3">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-player-track">
          <div
            className="h-full bg-gradient-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          {/* Song Info */}
          <div className="flex items-center space-x-4 flex-1">
            <img
              src={currentSong.coverArt || '/placeholder.svg'}
              alt={currentSong.album}
              className="w-14 h-14 rounded-lg shadow-lg"
            />
            <div className="min-w-0">
              <h4 className="font-semibold text-foreground truncate">
                {currentSong.title}
              </h4>
              <p className="text-sm text-muted-foreground truncate">
                {currentSong.artist}
              </p>
            </div>
          </div>

          {/* Player Controls */}
          <div className="flex items-center space-x-4">
            <Button
              size="icon"
              variant="ghost"
              onClick={previous}
              disabled={queue.length === 0}
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button
              size="icon"
              className="w-12 h-12 rounded-full bg-primary hover:bg-primary-hover glow"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={next}
              disabled={queue.length === 0}
            >
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          {/* Time and Additional Controls */}
          <div className="flex items-center space-x-4 flex-1 justify-end">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{formatDuration(currentTime)}</span>
              <span>/</span>
              <span>{formatDuration(currentSong.duration)}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={handleFavorite}
                className={isFavorite(currentSong.id) ? 'text-accent' : ''}
              >
                <Heart className={`w-4 h-4 ${isFavorite(currentSong.id) ? 'fill-current' : ''}`} />
              </Button>

              {/* Volume Control */}
              <div className="hidden sm:flex items-center space-x-2">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setShowVolume(!showVolume)}
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
                {showVolume && (
                  <div className="w-24">
                    <Slider
                      value={[volume * 100]}
                      onValueChange={handleVolumeChange}
                      max={100}
                      step={1}
                      className="cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Queue */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button size="icon" variant="ghost" className="relative">
                    <ListMusic className="w-4 h-4" />
                    {queue.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                        {queue.length}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Queue ({queue.length} songs)</SheetTitle>
                  </SheetHeader>
                  <div className="mt-4 space-y-2">
                    {queue.map((song, index) => (
                      <div
                        key={`${song.id}-${index}`}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={song.coverArt || '/placeholder.svg'}
                            alt={song.title}
                            className="w-10 h-10 rounded"
                          />
                          <div>
                            <p className="text-sm font-medium">{song.title}</p>
                            <p className="text-xs text-muted-foreground">{song.artist}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFromQueue(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Seek Bar - Desktop */}
        <div className="hidden sm:flex items-center space-x-3 mt-2">
          <span className="text-xs text-muted-foreground">
            {formatDuration(currentTime)}
          </span>
          <Slider
            value={[progress]}
            onValueChange={handleSeek}
            max={100}
            step={0.1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground">
            {formatDuration(currentSong.duration)}
          </span>
        </div>
      </div>
    </div>
  );
}