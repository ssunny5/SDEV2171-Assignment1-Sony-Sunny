
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useAccelerometer } from "@/hooks/use-accelerometer";

export default function SleepMotionScreen() {
    const {
        isSampling,
        isLoading,
        latestReading,
        result,
        error,
        sampleCount,
        startSampling,
        stopSampling,
    } = useAccelerometer();

    const movementDescriptions = {
        Low: "Minimal device movement was detected during the sample.",
        Moderate: "Some device movement was detected during the sample.",
        High: "Significant device movement was detected during the sample.",
    };

    return (
        <SafeAreaView
            style={styles.container}
            edges={["bottom"]}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.title}>
                    Motion Context
                </Text>

                <Text style={styles.subtitle}>
                    Check your device movement before bedtime
                    using a short motion sample.
                </Text>

                <View style={styles.sensorCard}>
                    <Text style={styles.cardTitle}>
                        Accelerometer Readings
                    </Text>

                    <View style={styles.readingsRow}>
                        <View style={styles.reading}>
                            <Text style={styles.axis}>X-Axis</Text>

                            <Text style={styles.value}>
                                {latestReading?.x.toFixed(3) ?? "--"}
                            </Text>

                            <Text style={styles.unit}>g</Text>
                        </View>

                        <View style={styles.reading}>
                            <Text style={styles.axis}>Y-Axis</Text>

                            <Text style={styles.value}>
                                {latestReading?.y.toFixed(3) ?? "--"}
                            </Text>

                            <Text style={styles.unit}>g</Text>
                        </View>

                        <View style={styles.reading}>
                            <Text style={styles.axis}>Z-Axis</Text>

                            <Text style={styles.value}>
                                {latestReading?.z.toFixed(3) ?? "--"}
                            </Text>

                            <Text style={styles.unit}>g</Text>
                        </View>
                    </View>

                    <Text style={styles.sampleCount}>
                        Samples collected: {sampleCount}
                    </Text>

                    <Text style={styles.sampleCount}>
                        Status: {
                            isLoading
                                ? "Preparing..."
                                : isSampling
                                    ? "Sampling..."
                                    : error
                                        ? "Error"
                                        : result
                                            ? "Completed"
                                            : "Idle"
                        }
                    </Text>
                </View>

                <Pressable
                    style={[
                        styles.button,
                        isSampling && styles.stopButton,
                        isLoading && styles.disabledButton,
                    ]}
                    disabled={isLoading}
                    onPress={
                        isSampling
                            ? stopSampling
                            : startSampling
                    }
                >
                    {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.buttonText}>
                            {isSampling
                                ? "Stop Motion Sample"
                                : "Start Motion Sample"}
                        </Text>
                    )}
                </Pressable>

                <Text style={styles.helperText}>
                    Sampling automatically stops after 10 seconds.
                </Text>

                {error && (
                    <View style={styles.errorCard}>
                        <Text style={styles.errorText}>
                            {error}
                        </Text>
                    </View>
                )}

                {result && (
                    <View style={styles.resultCard}>
                        <Text style={styles.sectionTitle}>
                            Movement Result
                        </Text>

                        <Text style={styles.intensity}>
                            {result.intensity}
                        </Text>

                        <Text style={styles.resultText}>
                            Average movement deviation:{" "}
                            {result.averageMovement.toFixed(3)} g
                        </Text>

                        <Text style={styles.resultText}>
                            Total samples: {result.sampleCount}
                        </Text>

                        <Text style={styles.resultDescription}>
                            {movementDescriptions[result.intensity]}
                        </Text>
                    </View>
                )}

                <View style={styles.infoCard}>
                    <Text style={styles.sectionTitle}>
                        About This Measurement
                    </Text>

                    <Text style={styles.infoText}>
                        This feature provides additional context
                        about device movement before bedtime.
                        It does not measure sleep quality,
                        detect sleep stages, or diagnose sleep
                        disorders.
                    </Text>

                    <Text style={styles.infoText}>
                        Motion readings are collected only during
                        the sample and are not uploaded to the
                        server or permanently stored.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F8F1",
    },

    content: {
        padding: 24,
        paddingBottom: 30,
    },

    title: {
        fontSize: 30,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        lineHeight: 24,
        color: "#6B7280",
        marginBottom: 24,
    },

    sensorCard: {
        backgroundColor: "#166534",
        padding: 20,
        borderRadius: 20,
        marginBottom: 20,
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#FFFFFF",
        marginBottom: 20,
    },

    readingsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },

    reading: {
        flex: 1,
        alignItems: "center",
    },

    axis: {
        color: "#E0E7FF",
        fontSize: 14,
        marginBottom: 8,
    },

    value: {
        color: "#FACC15",
        fontSize: 24,
        fontWeight: "800",
    },

    unit: {
        color: "#E0E7FF",
        fontSize: 14,
        marginTop: 4,
    },

    sampleCount: {
        fontSize: 14,
        color: "#E0E7FF",
        marginTop: 6,
    },

    button: {
        backgroundColor: "#166534",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
    },

    stopButton: {
        backgroundColor: "#DC2626",
    },

    disabledButton: {
        opacity: 0.6,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },

    helperText: {
        fontSize: 13,
        color: "#6B7280",
        textAlign: "center",
        marginTop: 10,
        marginBottom: 20,
    },

    resultCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 12,
    },

    intensity: {
        fontSize: 34,
        fontWeight: "800",
        color: "#166534",
        marginBottom: 12,
    },

    resultText: {
        fontSize: 15,
        color: "#374151",
        marginBottom: 6,
    },

    resultDescription: {
        fontSize: 15,
        lineHeight: 22,
        color: "#6B7280",
        marginTop: 12,
    },

    errorCard: {
        backgroundColor: "#FEE2E2",
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
    },

    errorText: {
        color: "#B91C1C",
        fontSize: 15,
        lineHeight: 22,
    },

    infoCard: {
        backgroundColor: "#E8ECD9",
        padding: 20,
        borderRadius: 16,
    },

    infoText: {
        fontSize: 14,
        lineHeight: 22,
        color: "#374151",
        marginBottom: 10,
    },
});
