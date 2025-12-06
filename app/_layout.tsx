import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { generateId } from "@/lib/utils";

export default function RootLayout() {
  const { deviceId, setDeviceId } = useAppStore();

  // Generate device ID on first launch
  useEffect(() => {
    if (!deviceId) {
      setDeviceId(generateId());
    }
  }, [deviceId, setDeviceId]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#f5f1e8" },
          animation: "fade",
        }}
      />
    </>
  );
}

