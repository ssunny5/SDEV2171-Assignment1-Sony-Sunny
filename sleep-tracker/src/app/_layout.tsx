import { Stack } from "expo-router";
import { AppProvider, useAppContext } from "@/context/AppContext";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";


function AppNavigator(){
  const { isAuthenticated, isRestoring } = useAppContext();

  if (isRestoring) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#166534" />
        <Text style={styles.loadingText}>Restoring session...</Text>
      </View>
    );
  }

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

        <Stack.Screen
          name="sleep-motion"
          options={{ title: "Bedtime Motion Check" }}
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
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F7F8F1",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    fontSize: 16,
    color: "#166534",
    marginTop: 15,
  },
});