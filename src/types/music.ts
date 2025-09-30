export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverArt: string;
  previewUrl: string;
  genre: string;
  releaseDate: string;
  chartPosition?: number;
  isFullLength?: boolean; // Flag for full-length songs
  firebasePath?: string; // Path to Firebase Storage audio file
}

export interface SearchResult {
  songs: Song[];
  totalCount: number;
}

export interface ChartData {
  title: string;
  songs: Song[];
  lastUpdated: string;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  songs: Song[];
  createdAt: string;
  updatedAt: string;
  coverImage?: string;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  queue: Song[];
  queueIndex: number;
}

export interface Genre {
  id: string;
  name: string;
  icon?: string;
  color?: string;
}