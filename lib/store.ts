import { create } from "zustand";
import { MoodType, RatingType, Video } from "./database.types";

interface AppState {
  // Device ID for anonymous session tracking
  deviceId: string | null;
  setDeviceId: (id: string) => void;

  // Current session state
  selectedMood: MoodType | null;
  setSelectedMood: (mood: MoodType | null) => void;

  currentVideo: Video | null;
  setCurrentVideo: (video: Video | null) => void;

  currentSessionId: string | null;
  setCurrentSessionId: (id: string | null) => void;

  // Reset the session state (after rating)
  resetSession: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  deviceId: null,
  setDeviceId: (id) => set({ deviceId: id }),

  selectedMood: null,
  setSelectedMood: (mood) => set({ selectedMood: mood }),

  currentVideo: null,
  setCurrentVideo: (video) => set({ currentVideo: video }),

  currentSessionId: null,
  setCurrentSessionId: (id) => set({ currentSessionId: id }),

  resetSession: () =>
    set({
      selectedMood: null,
      currentVideo: null,
      currentSessionId: null,
    }),
}));

