import { useState } from "react";
import { router } from "expo-router"
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FormField from "@/components/FormField";
import { useAppContext } from "@/context/AppContext";

export default function LoginScreen() {
  const { login } = useAppContext();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setSuccess("");

    // Validate required fields
    if (!email.trim() || !password) {
      setError("Email and password are required.");
      return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const message = await login(email.trim(), password);

      setSuccess(message);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sleep Tracker</Text>

      <Text style={styles.subtitle}>
        Log in to access your sleep records.
      </Text>

      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        editable={!loading}
      />

      <FormField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Enter your password"
        secureTextEntry
        autoCapitalize="none"
        editable={!loading}
      />

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}

      {success ? (
        <Text style={styles.successText}>{success}</Text>
      ) : null}

      <Pressable
        style={[
          styles.button,
          loading && styles.disabledButton,
        ]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FACC15" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </Pressable>
      <Pressable
        onPress={() => router.push("/register")}
        disabled={loading}
      >
        <Text style={styles.registerLink}>
          Create an account
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F8F1",
        padding: 24,
    },

    title: {
        fontSize: 32,
        fontWeight: "800",
        color: "#111827",
        marginTop: 20,
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        marginBottom: 30,
    },

    button: {
        backgroundColor: "#166534",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "#FACC15",
        fontSize: 16,
        fontWeight: "700",
    },

    disabledButton: {
        opacity: 0.6,
    },

    errorText: {
        color: "#DC2626",
        fontSize: 14,
        marginBottom: 12,
    },

    successText: {
        color: "#166534",
        fontSize: 14,
        marginBottom: 12,
    },

    registerLink: {
        color: "#166534",
        fontSize: 15,
        fontWeight: "600",
        textAlign: "center",
        marginTop: 20,
    },
});