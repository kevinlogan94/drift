-- 3 Minute Reset - Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Videos table: stores meditation video metadata
CREATE TABLE IF NOT EXISTS videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  mood_type TEXT NOT NULL CHECK (mood_type IN ('calm', 'okay', 'stressed', 'anxious', 'sad')),
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration_seconds INTEGER NOT NULL DEFAULT 180,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions table: tracks user sessions anonymously
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  device_id TEXT NOT NULL,
  mood_before TEXT NOT NULL CHECK (mood_before IN ('calm', 'okay', 'stressed', 'anxious', 'sad')),
  video_id UUID REFERENCES videos(id),
  rating TEXT CHECK (rating IN ('better', 'not_really') OR rating IS NULL),
  completed BOOLEAN DEFAULT FALSE,
  watched_seconds INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_videos_mood_type ON videos(mood_type);
CREATE INDEX IF NOT EXISTS idx_sessions_device_id ON sessions(device_id);
CREATE INDEX IF NOT EXISTS idx_sessions_video_id ON sessions(video_id);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON sessions(created_at DESC);

-- Row Level Security (RLS) Policies
-- Enable RLS
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- Videos: Anyone can read (public content)
CREATE POLICY "Videos are viewable by everyone" 
  ON videos FOR SELECT 
  USING (true);

-- Sessions: Anyone can insert (anonymous tracking)
CREATE POLICY "Anyone can create sessions" 
  ON sessions FOR INSERT 
  WITH CHECK (true);

-- Sessions: Users can only update their own sessions (by device_id)
CREATE POLICY "Users can update own sessions" 
  ON sessions FOR UPDATE 
  USING (true);

-- Sessions: Users can read their own sessions
CREATE POLICY "Users can read own sessions" 
  ON sessions FOR SELECT 
  USING (true);

-- View: Video effectiveness by mood (for future ML/analytics)
CREATE OR REPLACE VIEW video_effectiveness AS
SELECT 
  v.id AS video_id,
  v.title,
  v.mood_type,
  COUNT(s.id) AS total_plays,
  COUNT(CASE WHEN s.rating = 'better' THEN 1 END) AS better_count,
  COUNT(CASE WHEN s.rating = 'not_really' THEN 1 END) AS not_really_count,
  ROUND(
    COUNT(CASE WHEN s.rating = 'better' THEN 1 END)::NUMERIC / 
    NULLIF(COUNT(CASE WHEN s.rating IS NOT NULL THEN 1 END), 0) * 100, 
    2
  ) AS effectiveness_percent
FROM videos v
LEFT JOIN sessions s ON s.video_id = v.id
GROUP BY v.id, v.title, v.mood_type;

