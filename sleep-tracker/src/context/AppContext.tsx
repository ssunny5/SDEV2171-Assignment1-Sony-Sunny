import * as SecureStore from "expo-secure-store";
import { Alert, Platform } from "react-native";
import { API_BASE_URL } from "@/constants/api";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const TOKEN_KEY = "auth_token";

type User = {
  id: string;
  name: string;
  email: string;
};

export type SleepEntry = {
  id: number;
  userId: string;
  date: string;
  bedTime: string;
  wakeTime: string;
  quality: number;
};

export type SleepEntryInput = {
  date: string;
  bedTime: string;
  wakeTime: string;
  quality: number;
};

type AppContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isRestoring: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  login: (email: string, password: string) => Promise<string>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<string>;
  logout: () => Promise<void>;
  sleepEntries: SleepEntry[];
  sleepLoading: boolean;
  sleepError: string;
  loadSleepEntries: () => Promise<void>;
  addSleepEntry: (entry: SleepEntryInput) => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(
  undefined
);

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>([]);
  const [sleepLoading, setSleepLoading] = useState(false);
  const [sleepError, setSleepError] = useState("");

  const isAuthenticated = user !== null && token !== null;

  useEffect(() => {
    const restoreSession = async () => {
      try {
        if (Platform.OS === "web") {
          return;
        }

        const savedToken =
          await SecureStore.getItemAsync(TOKEN_KEY);

        if (!savedToken) {
          return;
        }

        const controller = new AbortController();

        const timeout = setTimeout(() => {
          controller.abort();
        }, 5000);

        const response = await fetch(
          `${API_BASE_URL}/auth/me`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${savedToken}`,
            },
            signal: controller.signal,
          }
        ).finally(() => {
          clearTimeout(timeout);
        });

        if (response.status === 401) {
          await SecureStore.deleteItemAsync(TOKEN_KEY);
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to restore session.");
        }

        const data = await response.json();

        setUser(data.user);
        setToken(savedToken);
      } catch (error) {
        console.warn("Session restoration failed:", error);
      } finally {
        setIsRestoring(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed.");
    }

    if (Platform.OS !== "web") {
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
    }

    setUser(data.user);
    setToken(data.token);

    return data.message;
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Registration failed.");
    }

    if (Platform.OS !== "web") {
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
    }

    setUser(data.user);
    setToken(data.token);

    return data.message;
  };

  const logout = useCallback(async () => {
    try {
      if (Platform.OS !== "web") {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
      }
      setUser(null);
      setToken(null);
      setSleepEntries([]);
      setSleepLoading(false);
      setSleepError("");
    } catch (error) {
      console.error("Logout failed:", error);
      Alert.alert("Logout failed", "Please try again.");
    }
  }, []);

  const loadSleepEntries = useCallback(async () => {
    if (!token) {
      return;
    }

    setSleepLoading(true);
    setSleepError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/sleep-entries`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        await logout();
        Alert.alert(
          "Session expired",
          "Please log in again."
        );
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to load sleep entries."
        );
      }

      if (!Array.isArray(data.entries)) {
        throw new Error("Unexpected data received from the server.");
      }

      setSleepEntries(data.entries);
    } catch (error) {
      setSleepError(
        error instanceof Error
          ? error.message
          : "Unable to load sleep entries."
      );
    } finally {
      setSleepLoading(false);
    }
  }, [token, logout]);

  const addSleepEntry = async (entry: SleepEntryInput) => {
    if (!token) {
      throw new Error("Please log in first.");
    }

    const response = await fetch(
      `${API_BASE_URL}/sleep-entries`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(entry),
      }
    );

    if (response.status === 401) {
      await logout();
      throw new Error("Session expired. Please log in again.");
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Failed to save sleep entry."
      );
    }

    if (!data.entry || typeof data.entry.id !== "number") {
      throw new Error("Unexpected response from the server.");
    }

    setSleepEntries((previousEntries) => [
      data.entry,
      ...previousEntries,
    ]);
  };


  useEffect(() => {
    if (isAuthenticated) {
      // Synchronize shared sleep data with the authenticated session.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadSleepEntries();
    }
  }, [isAuthenticated, loadSleepEntries]);

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isRestoring,
        setUser,
        setToken,
        login,
        register,
        logout,
        sleepEntries,
        sleepLoading,
        sleepError,
        loadSleepEntries,
        addSleepEntry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}



export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used within AppProvider"
    );
  }

  return context;
}