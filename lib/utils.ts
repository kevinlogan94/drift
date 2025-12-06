import { MoodType } from "./database.types";

// Mood configuration
export const MOODS: { type: MoodType; emoji: string; label: string }[] = [
  { type: "calm", emoji: "😌", label: "Calm" },
  { type: "okay", emoji: "😐", label: "Okay" },
  { type: "stressed", emoji: "😰", label: "Stressed" },
  { type: "anxious", emoji: "😟", label: "Anxious" },
  { type: "sad", emoji: "😢", label: "Sad" },
];

// Generate a simple unique ID
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Format seconds to mm:ss
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

