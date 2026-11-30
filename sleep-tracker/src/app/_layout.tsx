import { Stack } from "expo-router";
import { AppProvider, useAppContext } from "@/context/AppContext";


function AppNavigator(){
  const { isAuthenticated } = useAppContext();
  
  return(
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
      }}
    >
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen
          name="login"
          options={{ title: "Login" }}
        />

        <Stack.Screen
          name="register"
          options={{ title: "Registration" }}
        />
      </Stack.Protected>

      {/* Protected screens */}
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen
          name="index"
          options={{ title: "Sleep Tracker" }}
        />

        <Stack.Screen
          name="sleep-entry"
          options={{ title: "Sleep Log" }}
        />

        <Stack.Screen
          name="sleep-list"
          options={{ title: "Sleep Log History" }}
        />

        <Stack.Screen
          name="sleep-statistics"
          options={{ title: "Sleep Statistics" }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <AppNavigator/>
    </AppProvider>
  )
}