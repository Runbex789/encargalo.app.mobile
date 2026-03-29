import "../global.css";

import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { PaperProvider } from "react-native-paper";

import useAuthStore from "../features/auth/store/useAuthStore";

const theme = {
  colors: {
    primary: "#fc6b2b",
  },
};

export default function RootLayout() {
  const rehydrate = useAuthStore((s) => s.rehydrate);

  useEffect(() => {
    rehydrate();
  }, [rehydrate]);

  useEffect(() => {
    if (Platform.OS === "android" && Platform.Version < 35) {
      NavigationBar.setBackgroundColorAsync("#FFFFFF");
    }
    NavigationBar.setButtonStyleAsync("dark");
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }} />
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
