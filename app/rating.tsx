import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { RatingButton } from "@/components/rating-button";
import { useAppStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { MOODS } from "@/lib/utils";
import { RatingType } from "@/lib/database.types";

export default function RatingScreen() {
  const { selectedMood, currentSessionId, resetSession } = useAppStore();

  const currentMoodConfig = MOODS.find((m) => m.type === selectedMood);

  const handleRating = async (rating: RatingType) => {
    // Update session with rating
    if (currentSessionId) {
      await supabase
        .from("sessions")
        .update({ rating })
        .eq("id", currentSessionId);
    }

    // Reset and go back to mood select
    resetSession();
    router.replace("/");
  };

  const handleSkip = () => {
    resetSession();
    router.replace("/");
  };

  return (
    <SafeAreaView className="flex-1 bg-warmbeige-200">
      <View className="flex-1 px-6 justify-center">
        {/* Success message */}
        <View className="items-center mb-12">
          <Text className="text-6xl mb-6">✨</Text>
          <Text className="text-3xl font-bold text-deepnavy-900 mb-3 text-center">
            Great job taking{"\n"}that moment
          </Text>
          <Text className="text-lg text-deepnavy-600 text-center">
            You selected{" "}
            <Text className="font-semibold">
              {currentMoodConfig?.emoji} {currentMoodConfig?.label}
            </Text>
          </Text>
        </View>

        {/* Rating question */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-deepnavy-800 text-center mb-6">
            Do you feel better?
          </Text>

          <View className="flex-row justify-center">
            <RatingButton
              emoji="👍"
              label="Better"
              variant="positive"
              onPress={() => handleRating("better")}
            />
            <RatingButton
              emoji="👎"
              label="Not really"
              variant="negative"
              onPress={() => handleRating("not_really")}
            />
          </View>
        </View>

        {/* Skip option */}
        <View className="items-center mt-8">
          <Text
            onPress={handleSkip}
            className="text-base text-deepnavy-400 underline"
          >
            Skip feedback
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

