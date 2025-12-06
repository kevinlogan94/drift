import { Pressable, Text, View } from "react-native";
import { MoodType } from "@/lib/database.types";

interface MoodButtonProps {
  emoji: string;
  label: string;
  type: MoodType;
  onPress: (type: MoodType) => void;
  selected?: boolean;
}

export function MoodButton({
  emoji,
  label,
  type,
  onPress,
  selected = false,
}: MoodButtonProps) {
  return (
    <Pressable
      onPress={() => onPress(type)}
      className={`
        items-center justify-center p-4 rounded-3xl
        ${selected ? "bg-sage-200 scale-105" : "bg-white/60 active:bg-white/80"}
        transition-all duration-200
      `}
      style={{ width: 100, height: 100 }}
    >
      <Text className="text-5xl mb-1">{emoji}</Text>
      <Text
        className={`text-sm font-medium ${
          selected ? "text-sage-800" : "text-deepnavy-600"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

