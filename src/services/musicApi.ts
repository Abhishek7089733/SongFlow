import { Song, SearchResult, ChartData } from '@/types/music';

const ITUNES_API_BASE = 'https://itunes.apple.com';
const AUDIOMACK_API_BASE = 'https://api.audiomack.com/v1';

export class MusicApiService {
  private static instance: MusicApiService;

  private constructor() {}

  public static getInstance(): MusicApiService {
    if (!MusicApiService.instance) {
      MusicApiService.instance = new MusicApiService();
    }
    return MusicApiService.instance;
  }

  async searchSongs(query: string, limit: number = 50): Promise<SearchResult> {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}/search?term=${encodeURIComponent(query)}&media=music&limit=${limit}`
      );
      const data = await response.json();
      
      const songs: Song[] = data.results.map((item: any) => ({
        id: item.trackId?.toString() || Math.random().toString(),
        title: item.trackName || 'Unknown Title',
        artist: item.artistName || 'Unknown Artist',
        album: item.collectionName || 'Unknown Album',
        duration: item.trackTimeMillis ? Math.floor(item.trackTimeMillis / 1000) : 0,
        coverArt: item.artworkUrl100?.replace('100x100', '600x600') || '',
        previewUrl: item.previewUrl || '',
        genre: item.primaryGenreName || 'Unknown',
        releaseDate: item.releaseDate || new Date().toISOString(),
      }));

      return {
        songs,
        totalCount: data.resultCount || 0,
      };
    } catch (error) {
      console.error('Error searching songs:', error);
      return { songs: [], totalCount: 0 };
    }
  }

  async getTopCharts(genre?: string): Promise<ChartData> {
    try {
      // Using top songs endpoint
      const genreParam = genre ? `&genreId=${genre}` : '';
      const response = await fetch(
        `${ITUNES_API_BASE}/search?term=popular&media=music&limit=50${genreParam}`
      );
      const data = await response.json();
      
      const songs: Song[] = data.results.map((item: any, index: number) => ({
        id: item.trackId?.toString() || Math.random().toString(),
        title: item.trackName || 'Unknown Title',
        artist: item.artistName || 'Unknown Artist',
        album: item.collectionName || 'Unknown Album',
        duration: item.trackTimeMillis ? Math.floor(item.trackTimeMillis / 1000) : 0,
        coverArt: item.artworkUrl100?.replace('100x100', '600x600') || '',
        previewUrl: item.previewUrl || '',
        genre: item.primaryGenreName || 'Unknown',
        releaseDate: item.releaseDate || new Date().toISOString(),
        chartPosition: index + 1,
      }));

      return {
        title: genre ? `Top ${genre} Songs` : 'Top Charts',
        songs,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching charts:', error);
      return { title: 'Top Charts', songs: [], lastUpdated: new Date().toISOString() };
    }
  }

  async getSongsByGenre(genre: string, limit: number = 30): Promise<Song[]> {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}/search?term=${encodeURIComponent(genre)}&media=music&limit=${limit}&attribute=genreTerm`
      );
      const data = await response.json();
      
      return data.results.map((item: any) => ({
        id: item.trackId?.toString() || Math.random().toString(),
        title: item.trackName || 'Unknown Title',
        artist: item.artistName || 'Unknown Artist',
        album: item.collectionName || 'Unknown Album',
        duration: item.trackTimeMillis ? Math.floor(item.trackTimeMillis / 1000) : 0,
        coverArt: item.artworkUrl100?.replace('100x100', '600x600') || '',
        previewUrl: item.previewUrl || '',
        genre: item.primaryGenreName || genre,
        releaseDate: item.releaseDate || new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Error fetching songs by genre:', error);
      return [];
    }
  }

  // Audiomack API integration for full-length songs
  async searchAudiomackSongs(query: string, limit: number = 20): Promise<Song[]> {
    try {
      // Note: You'll need to register for Audiomack API access and add your API key
      const API_KEY = process.env.VITE_AUDIOMACK_API_KEY || 'your-audiomack-api-key';
      
      const response = await fetch(
        `${AUDIOMACK_API_BASE}/music/search?q=${encodeURIComponent(query)}&limit=${limit}`,
        {
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Audiomack API request failed');
      }
      
      const data = await response.json();
      
      return data.results?.map((item: any) => ({
        id: item.id?.toString() || Math.random().toString(),
        title: item.title || 'Unknown Title',
        artist: item.artist?.name || 'Unknown Artist',
        album: item.album?.title || 'Unknown Album',
        duration: item.duration || 0,
        coverArt: item.image?.large || item.image?.medium || '',
        previewUrl: item.stream_url || '', // Full-length stream URL
        genre: item.genre || 'Unknown',
        releaseDate: item.release_date || new Date().toISOString(),
        isFullLength: true, // Flag to indicate full-length song
      })) || [];
    } catch (error) {
      console.error('Error searching Audiomack:', error);
      // Fallback to iTunes if Audiomack fails
      return this.searchSongs(query, limit).then(result => result.songs);
    }
  }

  // Firebase Storage integration for self-hosted audio
  async getFirebaseAudioUrl(audioPath: string): Promise<string> {
    try {
      // This requires Firebase SDK setup
      // Import { storage } from your Firebase config
      // const { getDownloadURL, ref } = await import('firebase/storage');
      // const audioRef = ref(storage, audioPath);
      // return await getDownloadURL(audioRef);
      
      // For now, return a placeholder or direct URL
      return `https://firebasestorage.googleapis.com/v0/b/your-project.appspot.com/o/${encodeURIComponent(audioPath)}?alt=media`;
    } catch (error) {
      console.error('Error getting Firebase audio URL:', error);
      return '';
    }
  }
}

export const musicApi = MusicApiService.getInstance();