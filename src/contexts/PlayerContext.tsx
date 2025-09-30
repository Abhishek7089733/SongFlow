import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Song, PlayerState } from '@/types/music';
import { toast } from '@/hooks/use-toast';

interface PlayerContextType extends PlayerState {
  play: (song?: Song) => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  setQueue: (songs: Song[], startIndex?: number) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 0.7,
    queue: [],
    queueIndex: -1,
  });

  useEffect(() => {
    const audio = new Audio();
    audio.volume = state.volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setState(prev => ({ ...prev, currentTime: audio.currentTime }));
    };

    const handleEnded = () => {
      next();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);

  const play = useCallback(async (song?: Song) => {
    if (!audioRef.current) return;

    if (song) {
      // Play a specific song
      let audioUrl = song.previewUrl;
      
      // Handle Firebase Storage audio files
      if (song.firebasePath && !song.previewUrl) {
        try {
          const { musicApi } = await import('@/services/musicApi');
          audioUrl = await musicApi.getFirebaseAudioUrl(song.firebasePath);
        } catch (error) {
          console.error('Error getting Firebase audio URL:', error);
        }
      }
      
      if (audioUrl) {
        audioRef.current.src = audioUrl;
        
        // Set crossOrigin for CORS if needed
        audioRef.current.crossOrigin = 'anonymous';
        
        setState(prev => ({
          ...prev,
          currentSong: song,
          isPlaying: true,
          currentTime: 0,
        }));
        
        audioRef.current.play().catch(error => {
          console.error('Error playing audio:', error);
          toast({
            title: "Playback Error",
            description: song.isFullLength 
              ? "Unable to stream this full track" 
              : "Unable to play this track preview",
            variant: "destructive",
          });
        });
      } else {
        toast({
          title: "No Audio Available",
          description: "This track doesn't have an audio source",
          variant: "destructive",
        });
      }
    } else if (state.currentSong) {
      // Resume current song
      audioRef.current.play().catch(error => {
        console.error('Error resuming audio:', error);
        toast({
          title: "Playback Error",
          description: "Unable to resume playback",
          variant: "destructive",
        });
      });
      setState(prev => ({ ...prev, isPlaying: true }));
    }
  }, [state.currentSong]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [state.isPlaying, play, pause]);

  const next = useCallback(() => {
    if (state.queue.length === 0) return;
    
    const nextIndex = (state.queueIndex + 1) % state.queue.length;
    const nextSong = state.queue[nextIndex];
    
    setState(prev => ({ ...prev, queueIndex: nextIndex }));
    play(nextSong);
  }, [state.queue, state.queueIndex, play]);

  const previous = useCallback(() => {
    if (state.queue.length === 0) return;
    
    const prevIndex = state.queueIndex === 0 ? state.queue.length - 1 : state.queueIndex - 1;
    const prevSong = state.queue[prevIndex];
    
    setState(prev => ({ ...prev, queueIndex: prevIndex }));
    play(prevSong);
  }, [state.queue, state.queueIndex, play]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setState(prev => ({ ...prev, currentTime: time }));
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      setState(prev => ({ ...prev, volume }));
    }
  }, []);

  const addToQueue = useCallback((song: Song) => {
    setState(prev => ({
      ...prev,
      queue: [...prev.queue, song],
    }));
    toast({
      title: "Added to Queue",
      description: `${song.title} by ${song.artist}`,
    });
  }, []);

  const removeFromQueue = useCallback((index: number) => {
    setState(prev => ({
      ...prev,
      queue: prev.queue.filter((_, i) => i !== index),
      queueIndex: index < prev.queueIndex ? prev.queueIndex - 1 : prev.queueIndex,
    }));
  }, []);

  const clearQueue = useCallback(() => {
    setState(prev => ({
      ...prev,
      queue: [],
      queueIndex: -1,
    }));
  }, []);

  const setQueue = useCallback((songs: Song[], startIndex = 0) => {
    setState(prev => ({
      ...prev,
      queue: songs,
      queueIndex: startIndex,
    }));
    if (songs.length > 0 && startIndex >= 0) {
      play(songs[startIndex]);
    }
  }, [play]);

  const value: PlayerContextType = {
    ...state,
    play,
    pause,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    addToQueue,
    removeFromQueue,
    clearQueue,
    setQueue,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}