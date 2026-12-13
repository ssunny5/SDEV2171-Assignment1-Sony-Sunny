import { StyleSheet, Text, View, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import NavigationCard from "@/components/NavigationCard";
import { useAppContext } from "@/context/AppContext";

const calculateSleepDuration = (
  bedTime: string,
  wakeTime: string
): string => {
  const [bedHours, bedMinutes] = bedTime.split(":").map(Number);
  const [wakeHours, wakeMinutes] = wakeTime.split(":").map(Number);

  const bedTotal = bedHours * 60 + bedMinutes;
  const wakeTotal = wakeHours * 60 + wakeMinutes;

  const duration = (wakeTotal - bedTotal + 1440) % 1440;

  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  return `${hours}h ${minutes}m`;
};

const getQualityLabel = (quality: number): string => {
  const qualityLabels: Record<number, string> = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Great",
    5: "Excellent",
  };

  return qualityLabels[quality] ?? "Unknown";
};

export default function HomeScreen() {
  const { user,
    logout,
    sleepEntries,
    sleepLoading,
    sleepError,
    loadSleepEntries,
  } = useAppContext();

  const latestEntry = [...sleepEntries].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)[0];

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.header}>
          <Text style={styles.title}>Sleep Tracker</Text>

          <Text style={styles.welcome}>
            Welcome, {user?.name}!
          </Text>

          <Text style={styles.subtitle}>
            Track your sleep habits and understand your nightly sleep patterns.
          </Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Latest Sleep Record</Text>

          {sleepLoading ? (
            <Text style={styles.summaryDescription}>
              Loading sleep data...
            </Text>
          ) : sleepError ? (
            <>
              <Text style={styles.summaryDescription}>
                {sleepError}
              </Text>

              <Pressable onPress={loadSleepEntries}>
                <Text style={styles.retryText}>Try Again</Text>
              </Pressable>
            </>
          ) : latestEntry ? (
            <>
              <Text style={styles.summaryValue}>
                {calculateSleepDuration(
                  latestEntry.bedTime,
                  latestEntry.wakeTime
                )}
              </Text>

              <Text style={styles.summaryDescription}>
                {getQualityLabel(latestEntry.quality)} sleep quality
              </Text>

              <Text style={styles.summaryDescription}>
                {latestEntry.date}
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.summaryValue}>--</Text>

              <Text style={styles.summaryDescription}>
                No sleep records available.
              </Text>

              <Text style={styles.summaryDescription}>
                Log your sleep to get started.
              </Text>
            </>
          )}
        </View>

        <Text style={styles.sectionTitle}>
          What would you like to do?
        </Text>

        <NavigationCard
          title="Log Sleep"
          description="Record last night's sleep information"
          onPress={() => router.push("/sleep-entry")}
        />

        <NavigationCard
          title="View Sleep History"
          description="View your previous sleep records"
          onPress={() => router.push("/sleep-list")}
        />

        <NavigationCard
          title="View Statistics"
          description="Review your recent sleep patterns"
          onPress={() => router.push("/sleep-statistics")}
        />

        <NavigationCard
          title="Bedtime Motion Check"
          description="Check your movement before bedtime"
          onPress={() => router.push("/sleep-motion")}
        />

        <Pressable
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8F1",
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 24,
    paddingBottom: 30,
  },

  header: {
    marginTop: 20,
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#6b7280",
  },

  welcome: {
    fontSize: 18,
    fontWeight: "600",
    color: "#166534",
    marginBottom: 10,
  },

  summary: {
    backgroundColor: "#166534",
    padding: 24,
    borderRadius: 20,
    marginBottom: 32,
  },

  summaryLabel: {
    color: "#e0e7ff",
    fontSize: 14,
    marginBottom: 8,
  },

  summaryValue: {
    color: "#FACC15",
    fontSize: 34,
    fontWeight: "800",
  },

  summaryDescription: {
    color: "#e0e7ff",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1f2537",
    marginBottom: 16,
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: "#DC2626",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 16,
  },

  logoutText: {
    color: "#DC2626",
    fontSize: 16,
    fontWeight: "700",
  },
  retryText: {
    color: "#FACC15",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },
});