import { Stack } from "expo-router";
import { AppProvider } from "@/context/AppContext";

export default function RootLayout() {
  return (
    <AppProvider>
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
      }}
      >
        <Stack.Screen 
          name="index" 
          options={{ title: "Sleep Tracker"}}
        />
        <Stack.Screen 
          name="sleep-entry" 
          options={{ title: "Sleep Log"}}
        />
        <Stack.Screen 
          name="sleep-list" 
          options={{ title: "Sleep Log History"}}
        />
        <Stack.Screen 
          name="sleep-statistics" 
          options={{ title: "Sleep Statistics"}}
        />
        <Stack.Screen
          name="login"
          options={{ title: "Login" }}
        />
        <Stack.Screen
          name="register"
          options={{ title: "Registration" }}
        />
      </Stack>
      </AppProvider>
  );
}