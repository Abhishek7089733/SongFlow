import React from 'react';
import { Sparkles, Music, HeadphonesIcon } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 md:p-12 mb-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-white/80" />
          <span className="text-white/80 text-sm font-medium">Welcome to SongFlow</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Your Music,<br />
          <span className="text-white/90">Your Way</span>
        </h1>
        
        <p className="text-white/80 text-lg mb-8 max-w-xl">
          Discover millions of songs, create playlists, and enjoy unlimited streaming with crystal-clear quality.
        </p>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2 bg-white/20 backdrop-blur rounded-full px-4 py-2">
            <Music className="w-4 h-4 text-white" />
            <span className="text-white text-sm">50M+ Songs</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/20 backdrop-blur rounded-full px-4 py-2">
            <HeadphonesIcon className="w-4 h-4 text-white" />
            <span className="text-white text-sm">High Quality Audio</span>
          </div>
        </div>
      </div>
    </div>
  );
}