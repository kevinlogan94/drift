import { View, Text, Pressable, Dimensions } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { router } from "expo-router";
import { useAppStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { formatTime } from "@/lib/utils";
import { useState, useEffect, useCallback } from "react";

const { width, height } = Dimensions.get("window");

export default function ResetScreen() {
  const { currentVideo, currentSessionId } = useAppStore();
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);

  const player = useVideoPlayer(currentVideo?.video_url || "", (player) => {
    player.loop = false;
    player.play();
  });

  // Track playback progress
  useEffect(() => {
    if (!player) return;

    const interval = setInterval(() => {
      if (player.currentTime) {
        setCurrentTime(Math.floor(player.currentTime));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [player]);

  // Handle video end
  useEffect(() => {
    if (!player) return;

    const subscription = player.addListener("playingChange", (event) => {
      setIsPlaying(event.isPlaying);
    });

    const statusSubscription = player.addListener(
      "statusChange",
      async (event) => {
        if (event.status === "idle" && currentTime > 0) {
          // Video ended
          await handleVideoComplete();
        }
      }
    );

    return () => {
      subscription.remove();
      statusSubscription.remove();
    };
  }, [player, currentTime, currentSessionId]);

  const handleVideoComplete = async () => {
    // Update session as completed
    if (currentSessionId) {
      await supabase
        .from("sessions")
        .update({
          completed: true,
          watched_seconds: currentTime,
        })
        .eq("id", currentSessionId);
    }

    router.replace("/rating");
  };

  const togglePlayPause = useCallback(() => {
    if (player) {
      if (isPlaying) {
        player.pause();
      } else {
        player.play();
      }
    }
  }, [player, isPlaying]);

  const skipToRating = async () => {
    // Update session with partial watch time
    if (currentSessionId) {
      await supabase
        .from("sessions")
        .update({
          completed: false,
          watched_seconds: currentTime,
        })
        .eq("id", currentSessionId);
    }

    router.replace("/rating");
  };

  const duration = currentVideo?.duration_seconds || 180;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!currentVideo) {
    return (
      <View className="flex-1 bg-deepnavy-900 items-center justify-center">
        <Text className="text-white text-lg">Loading...</Text>
      </View>
    );
  }

  return (
    <Pressable
      className="flex-1 bg-deepnavy-900"
      onPress={() => setShowControls(!showControls)}
    >
      {/* Video Player */}
      <VideoView
        player={player}
        style={{ width, height }}
        contentFit="cover"
        nativeControls={false}
      />

      {/* Overlay Controls */}
      {showControls && (
        <View className="absolute inset-0 bg-black/30 justify-between">
          {/* Top bar */}
          <View className="pt-16 px-6">
            <Pressable onPress={skipToRating}>
              <Text className="text-white/80 text-base font-medium">
                Skip →
              </Text>
            </Pressable>
          </View>

          {/* Center play/pause */}
          <View className="items-center justify-center">
            <Pressable
              onPress={togglePlayPause}
              className="w-20 h-20 rounded-full bg-white/20 items-center justify-center"
            >
              <Text className="text-white text-4xl">
                {isPlaying ? "⏸" : "▶️"}
              </Text>
            </Pressable>
          </View>

          {/* Bottom progress */}
          <View className="pb-16 px-6">
            {/* Progress bar */}
            <View className="h-1 bg-white/30 rounded-full mb-3">
              <View
                className="h-1 bg-white rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>

            {/* Time display */}
            <View className="flex-row justify-between">
              <Text className="text-white/80 text-sm">
                {formatTime(currentTime)}
              </Text>
              <Text className="text-white/80 text-sm">
                {formatTime(duration)}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Minimal progress indicator (always visible) */}
      {!showControls && (
        <View className="absolute bottom-0 left-0 right-0 pb-12 px-6">
          <View className="h-1 bg-white/20 rounded-full">
            <View
              className="h-1 bg-white/60 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </View>
        </View>
      )}
    </Pressable>
  );
}

