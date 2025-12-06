import { View, Text } from "react-native";
import { forwardRef } from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = forwardRef<View, CardProps>(
  ({ children, className = "" }, ref) => {
    return (
      <View
        ref={ref}
        className={`bg-white/80 rounded-3xl p-6 shadow-sm ${className}`}
      >
        {children}
      </View>
    );
  }
);

Card.displayName = "Card";

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle = forwardRef<Text, CardTitleProps>(
  ({ children, className = "" }, ref) => {
    return (
      <Text
        ref={ref}
        className={`text-2xl font-bold text-deepnavy-900 ${className}`}
      >
        {children}
      </Text>
    );
  }
);

CardTitle.displayName = "CardTitle";

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription = forwardRef<Text, CardDescriptionProps>(
  ({ children, className = "" }, ref) => {
    return (
      <Text ref={ref} className={`text-base text-deepnavy-600 ${className}`}>
        {children}
      </Text>
    );
  }
);

CardDescription.displayName = "CardDescription";

