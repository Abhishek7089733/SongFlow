// Audio upload service for Firebase Storage
// This service handles uploading audio files to Firebase Storage

import { Song } from '@/types/music';

// Optional Firebase Storage imports
let ref: any;
let uploadBytes: any;
let getDownloadURL: any;
let deleteObject: any;
let storage: any;

try {
  const firebaseStorage = require('firebase/storage');
  const firebaseConfig = require('./firebaseConfig');
  
  ref = firebaseStorage.ref;
  uploadBytes = firebaseStorage.uploadBytes;
  getDownloadURL = firebaseStorage.getDownloadURL;
  deleteObject = firebaseStorage.deleteObject;
  storage = firebaseConfig.storage;
} catch (error) {
  console.log('Firebase Storage not available. Install Firebase SDK to enable audio uploads.');
}

export class AudioUploadService {
  private static instance: AudioUploadService;

  private constructor() {}

  public static getInstance(): AudioUploadService {
    if (!AudioUploadService.instance) {
      AudioUploadService.instance = new AudioUploadService();
    }
    return AudioUploadService.instance;
  }

  async uploadAudioFile(file: File, metadata: Partial<Song>): Promise<Song> {
    if (!storage || !ref || !uploadBytes || !getDownloadURL) {
      throw new Error('Firebase Storage not configured. Please install Firebase SDK and configure storage.');
    }

    try {
      // Create a unique filename
      const fileName = `audio/${Date.now()}_${file.name}`;
      const audioRef = ref(storage, fileName);

      // Upload the file
      const snapshot = await uploadBytes(audioRef, file);
      console.log('Audio file uploaded successfully');

      // Get the download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      // Create audio element to get duration
      const audio = new Audio();
      audio.src = URL.createObjectURL(file);
      
      return new Promise((resolve) => {
        audio.addEventListener('loadedmetadata', () => {
          const song: Song = {
            id: Date.now().toString(),
            title: metadata.title || file.name.replace(/\.[^/.]+$/, ""),
            artist: metadata.artist || 'Unknown Artist',
            album: metadata.album || 'Unknown Album',
            duration: Math.floor(audio.duration),
            coverArt: metadata.coverArt || '/placeholder.svg',
            previewUrl: downloadURL,
            genre: metadata.genre || 'Unknown',
            releaseDate: new Date().toISOString(),
            isFullLength: true,
            firebasePath: fileName,
          };
          
          // Clean up
          URL.revokeObjectURL(audio.src);
          resolve(song);
        });
      });
    } catch (error) {
      console.error('Error uploading audio file:', error);
      throw error;
    }
  }

  async deleteAudioFile(firebasePath: string): Promise<void> {
    if (!storage || !ref || !deleteObject) {
      throw new Error('Firebase Storage not configured.');
    }

    try {
      const audioRef = ref(storage, firebasePath);
      await deleteObject(audioRef);
      console.log('Audio file deleted successfully');
    } catch (error) {
      console.error('Error deleting audio file:', error);
      throw error;
    }
  }

  async getAudioUrl(firebasePath: string): Promise<string> {
    if (!storage || !ref || !getDownloadURL) {
      throw new Error('Firebase Storage not configured.');
    }

    try {
      const audioRef = ref(storage, firebasePath);
      return await getDownloadURL(audioRef);
    } catch (error) {
      console.error('Error getting audio URL:', error);
      throw error;
    }
  }
}

export const audioUploadService = AudioUploadService.getInstance();