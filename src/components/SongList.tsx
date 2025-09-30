import React from 'react';
import { Song } from '@/types/music';
import { SongCard } from './SongCard';
import { Button } from '@/components/ui/button';
import { usePlayer } from '@/contexts/PlayerContext';
import { PlayCircle, Shuffle } from 'lucide-react';

interface SongListProps {
  songs: Song[];
  title?: string;
  showChart?: boolean;
  emptyMessage?: string;
}

export function SongList({ songs, title, showChart, emptyMessage = "No songs found" }: SongListProps) {
  const { setQueue } = usePlayer();

  const handlePlayAll = () => {
    if (songs.length > 0) {
      setQueue(songs, 0);
    }
  };

  const handleShuffle = () => {
    if (songs.length > 0) {
      const shuffled = [...songs].sort(() => Math.random() - 0.5);
      setQueue(shuffled, 0);
    }
  };

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-24 h-24 mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
          <PlayCircle className="w-12 h-12 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold gradient-text">{title}</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handlePlayAll}
              className="hover-scale"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Play All
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleShuffle}
              className="hover-scale"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Shuffle
            </Button>
          </div>
        </div>
      )}
      
      <div className="space-y-2">
        {songs.map((song, index) => (
          <SongCard
            key={`${song.id}-${index}`}
            song={song}
            index={index}
            showChart={showChart}
          />
        ))}
      </div>
    </div>
  );
}