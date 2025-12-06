-- Seed data with public test videos
-- These are free public domain / sample videos for testing

-- Calm videos
INSERT INTO videos (title, description, mood_type, video_url, duration_seconds) VALUES
('Ocean Waves', 'Gentle ocean waves for a peaceful reset', 'calm', 
 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', 180),
('Morning Light', 'Soft morning light meditation', 'calm',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 180);

-- Okay videos
INSERT INTO videos (title, description, mood_type, video_url, duration_seconds) VALUES
('Gentle Focus', 'A gentle reset to maintain your balance', 'okay',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 180),
('Quiet Moment', 'A quiet moment of mindfulness', 'okay',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 180);

-- Stressed videos
INSERT INTO videos (title, description, mood_type, video_url, duration_seconds) VALUES
('Deep Breath', 'Release tension with deep breathing', 'stressed',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 180),
('Let Go', 'Let go of stress and find peace', 'stressed',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', 180);

-- Anxious videos
INSERT INTO videos (title, description, mood_type, video_url, duration_seconds) VALUES
('Grounding', 'Ground yourself in the present moment', 'anxious',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', 180),
('Safe Space', 'Create a safe space within', 'anxious',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', 180);

-- Sad videos
INSERT INTO videos (title, description, mood_type, video_url, duration_seconds) VALUES
('Gentle Comfort', 'A gentle embrace for difficult moments', 'sad',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4', 180),
('Light Within', 'Find the light within the darkness', 'sad',
 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4', 180);

