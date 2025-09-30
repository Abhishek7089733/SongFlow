import React from 'react';
import { Music2, Mic2, Guitar, Piano, Radio, Headphones, Disc, Drum } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface Genre {
  id: string;
  name: string;
  icon: React.ReactNode;
  gradient: string;
}

const genres: Genre[] = [
  { id: 'pop', name: 'Pop', icon: <Music2 className="w-8 h-8" />, gradient: 'from-pink-500 to-rose-500' },
  { id: 'rock', name: 'Rock', icon: <Guitar className="w-8 h-8" />, gradient: 'from-red-500 to-orange-500' },
  { id: 'hip-hop', name: 'Hip Hop', icon: <Mic2 className="w-8 h-8" />, gradient: 'from-purple-500 to-indigo-500' },
  { id: 'electronic', name: 'Electronic', icon: <Headphones className="w-8 h-8" />, gradient: 'from-blue-500 to-cyan-500' },
  { id: 'classical', name: 'Classical', icon: <Piano className="w-8 h-8" />, gradient: 'from-amber-500 to-yellow-500' },
  { id: 'jazz', name: 'Jazz', icon: <Disc className="w-8 h-8" />, gradient: 'from-green-500 to-emerald-500' },
  { id: 'country', name: 'Country', icon: <Radio className="w-8 h-8" />, gradient: 'from-orange-500 to-amber-500' },
  { id: 'latin', name: 'Latin', icon: <Drum className="w-8 h-8" />, gradient: 'from-red-500 to-pink-500' },
];

interface GenreGridProps {
  onGenreSelect: (genre: string) => void;
}

export function GenreGrid({ onGenreSelect }: GenreGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {genres.map((genre) => (
        <Card
          key={genre.id}
          className="group cursor-pointer overflow-hidden hover-scale"
          onClick={() => onGenreSelect(genre.id)}
        >
          <div className={`h-32 bg-gradient-to-br ${genre.gradient} p-4 flex flex-col justify-between text-white`}>
            <div className="self-end opacity-50 group-hover:opacity-100 transition-opacity">
              {genre.icon}
            </div>
            <h3 className="text-lg font-bold">{genre.name}</h3>
          </div>
        </Card>
      ))}
    </div>
  );
}