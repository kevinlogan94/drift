import { Pressable, Text } from "react-native";

interface RatingButtonProps {
  emoji: string;
  label: string;
  onPress: () => void;
  variant?: "positive" | "negative";
}

export function RatingButton({
  emoji,
  label,
  onPress,
  variant = "positive",
}: RatingButtonProps) {
  const bgStyles = {
    positive: "bg-sage-100 active:bg-sage-200",
    negative: "bg-lavender-100 active:bg-lavender-200",
  };

  const textStyles = {
    positive: "text-sage-800",
    negative: "text-lavender-800",
  };

  return (
    <Pressable
      onPress={onPress}
      className={`
        flex-1 items-center justify-center py-6 px-4 rounded-3xl mx-2
        ${bgStyles[variant]}
      `}
    >
      <Text className="text-4xl mb-2">{emoji}</Text>
      <Text className={`text-base font-semibold ${textStyles[variant]}`}>
        {label}
      </Text>
    </Pressable>
  );
}

