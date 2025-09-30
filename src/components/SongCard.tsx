import React from 'react';
import { Play, Pause, Heart, Plus, MoreVertical } from 'lucide-react';
import { Song } from '@/types/music';
import { usePlayer } from '@/contexts/PlayerContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { formatDuration } from '@/utils/formatters';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface SongCardProps {
  song: Song;
  index?: number;
  showChart?: boolean;
}

export function SongCard({ song, index, showChart }: SongCardProps) {
  const { currentSong, isPlaying, play, pause, addToQueue } = usePlayer();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  
  const isCurrentSong = currentSong?.id === song.id;
  const isPlayingThis = isCurrentSong && isPlaying;

  const handlePlayPause = () => {
    if (isCurrentSong) {
      if (isPlaying) {
        pause();
      } else {
        play();
      }
    } else {
      play(song);
    }
  };

  const handleFavorite = () => {
    if (isFavorite(song.id)) {
      removeFromFavorites(song.id);
    } else {
      addToFavorites(song);
    }
  };

  return (
    <div className={`group glass-card rounded-lg p-4 hover:shadow-glow transition-all duration-300 ${
      isCurrentSong ? 'border-primary glow' : ''
    }`}>
      <div className="flex items-center space-x-4">
        {/* Chart Position or Index */}
        {(showChart || index !== undefined) && (
          <div className="text-2xl font-bold text-muted-foreground w-8">
            {song.chartPosition || (index !== undefined ? index + 1 : '')}
          </div>
        )}

        {/* Album Art */}
        <div className="relative flex-shrink-0">
          <img
            src={song.coverArt || '/placeholder.svg'}
            alt={`${song.album} cover`}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute inset-0 w-16 h-16 rounded-lg bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handlePlayPause}
          >
            {isPlayingThis ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white" />
            )}
          </Button>
        </div>

        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">
            {song.title}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            {song.artist} • {song.album}
          </p>
        </div>

        {/* Duration */}
        <div className="text-sm text-muted-foreground hidden sm:block">
          {formatDuration(song.duration)}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleFavorite}
            className={isFavorite(song.id) ? 'text-accent' : ''}
          >
            <Heart className={`w-4 h-4 ${isFavorite(song.id) ? 'fill-current' : ''}`} />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => addToQueue(song)}>
                <Plus className="w-4 h-4 mr-2" />
                Add to Queue
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleFavorite}>
                <Heart className="w-4 h-4 mr-2" />
                {isFavorite(song.id) ? 'Remove from' : 'Add to'} Favorites
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}