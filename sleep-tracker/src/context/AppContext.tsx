import * as SecureStore from "expo-secure-store";
import { Alert, Platform } from "react-native";
import { API_BASE_URL } from "@/constants/api";
import {
  createContext,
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

        const response = await fetch(
          `${API_BASE_URL}/auth/me`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${savedToken}`,
            },
          }
        );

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
        console.error("Session restoration failed:", error);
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

  const logout = async () => {
    try {
      if (Platform.OS !== "web") {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
      }
      setUser(null);
      setToken(null);
    } catch (error) {
      console.error("Logout failed:", error);
      Alert.alert("Logout failed", "Please try again.");
    }
  };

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