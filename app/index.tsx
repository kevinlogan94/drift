import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { MoodButton } from "@/components/mood-button";
import { useAppStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { MOODS, generateId } from "@/lib/utils";
import { MoodType, Video } from "@/lib/database.types";

export default function MoodSelectScreen() {
  const { deviceId, setSelectedMood, setCurrentVideo, setCurrentSessionId } =
    useAppStore();

  const handleMoodSelect = async (mood: MoodType) => {
    setSelectedMood(mood);

    try {
      // Fetch random video for this mood
      const { data: videos, error } = await supabase
        .from("videos")
        .select("*")
        .eq("mood_type", mood);

      if (error) {
        console.error("Error fetching videos:", error);
        // For testing, use a placeholder video
        const placeholderVideo: Video = {
          id: generateId(),
          title: "Peaceful Reset",
          description: "A calming 3-minute reset for your mind",
          mood_type: mood,
          video_url:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          thumbnail_url: null,
          duration_seconds: 180,
          created_at: new Date().toISOString(),
        };
        setCurrentVideo(placeholderVideo);
        router.push("/reset");
        return;
      }

      if (videos && videos.length > 0) {
        // Pick random video
        const randomVideo = videos[Math.floor(Math.random() * videos.length)];
        setCurrentVideo(randomVideo);

        // Create session record
        const { data: session, error: sessionError } = await supabase
          .from("sessions")
          .insert({
            device_id: deviceId || generateId(),
            mood_before: mood,
            video_id: randomVideo.id,
            rating: null,
            completed: false,
            watched_seconds: 0,
          })
          .select()
          .single();

        if (session) {
          setCurrentSessionId(session.id);
        }

        router.push("/reset");
      } else {
        // No videos in DB, use placeholder
        const placeholderVideo: Video = {
          id: generateId(),
          title: "Peaceful Reset",
          description: "A calming 3-minute reset for your mind",
          mood_type: mood,
          video_url:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          thumbnail_url: null,
          duration_seconds: 180,
          created_at: new Date().toISOString(),
        };
        setCurrentVideo(placeholderVideo);
        router.push("/reset");
      }
    } catch (err) {
      console.error("Error:", err);
      // Fallback to placeholder
      const placeholderVideo: Video = {
        id: generateId(),
        title: "Peaceful Reset",
        description: "A calming 3-minute reset for your mind",
        mood_type: mood,
        video_url:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnail_url: null,
        duration_seconds: 180,
        created_at: new Date().toISOString(),
      };
      setCurrentVideo(placeholderVideo);
      router.push("/reset");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-warmbeige-200">
      <View className="flex-1 px-6 justify-center">
        {/* Header */}
        <View className="items-center mb-12">
          <Text className="text-4xl font-bold text-deepnavy-900 mb-3">
            How are you feeling?
          </Text>
          <Text className="text-lg text-deepnavy-600 text-center">
            Select your current mood for a{"\n"}personalized 3-minute reset
          </Text>
        </View>

        {/* Mood Grid */}
        <View className="items-center">
          {/* First row: 3 moods */}
          <View className="flex-row justify-center mb-4 gap-3">
            {MOODS.slice(0, 3).map((mood) => (
              <MoodButton
                key={mood.type}
                emoji={mood.emoji}
                label={mood.label}
                type={mood.type}
                onPress={handleMoodSelect}
              />
            ))}
          </View>
          {/* Second row: 2 moods */}
          <View className="flex-row justify-center gap-3">
            {MOODS.slice(3, 5).map((mood) => (
              <MoodButton
                key={mood.type}
                emoji={mood.emoji}
                label={mood.label}
                type={mood.type}
                onPress={handleMoodSelect}
              />
            ))}
          </View>
        </View>

        {/* Subtle footer */}
        <View className="items-center mt-16">
          <Text className="text-sm text-deepnavy-400">
            Take a moment. You deserve it.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

