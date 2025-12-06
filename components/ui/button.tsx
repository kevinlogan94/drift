import { Pressable, Text, View } from "react-native";
import { forwardRef } from "react";

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  disabled?: boolean;
  className?: string;
}

const variantStyles = {
  default: "bg-sage-600 active:bg-sage-700",
  outline: "border-2 border-sage-400 bg-transparent active:bg-sage-100",
  ghost: "bg-transparent active:bg-sage-100",
};

const sizeStyles = {
  default: "px-6 py-3",
  sm: "px-4 py-2",
  lg: "px-8 py-4",
  icon: "p-3",
};

const textVariantStyles = {
  default: "text-white",
  outline: "text-sage-700",
  ghost: "text-sage-700",
};

const textSizeStyles = {
  default: "text-base",
  sm: "text-sm",
  lg: "text-lg",
  icon: "text-base",
};

export const Button = forwardRef<View, ButtonProps>(
  (
    {
      children,
      onPress,
      variant = "default",
      size = "default",
      disabled = false,
      className = "",
    },
    ref
  ) => {
    return (
      <Pressable
        ref={ref}
        onPress={onPress}
        disabled={disabled}
        className={`
          rounded-2xl items-center justify-center
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${disabled ? "opacity-50" : ""}
          ${className}
        `}
      >
        {typeof children === "string" ? (
          <Text
            className={`font-semibold ${textVariantStyles[variant]} ${textSizeStyles[size]}`}
          >
            {children}
          </Text>
        ) : (
          children
        )}
      </Pressable>
    );
  }
);

Button.displayName = "Button";

