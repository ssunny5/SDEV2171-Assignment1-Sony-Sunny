import { useCallback, useEffect, useRef, useState } from "react";
import { Accelerometer } from "expo-sensors";
import { AppState } from "react-native";

import {
    calculateAverageMovement,
    classifyMovement,
    type MotionSample,
    type MotionIntensity,
} from "@/utils/motion-utils";

const SAMPLE_DURATION = 10000;
const SAMPLE_INTERVAL = 100;

type MotionResult = {
    averageMovement: number;
    intensity: MotionIntensity;
    sampleCount: number;
};

export function useAccelerometer() {
    const [isSampling, setIsSampling] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [permissionGranted, setPermissionGranted] =
        useState<boolean | null>(null);

    const [latestReading, setLatestReading] =
        useState<MotionSample | null>(null);

    const [result, setResult] = useState<MotionResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [sampleCount, setSampleCount] = useState(0);

    const samplesRef = useRef<MotionSample[]>([]);

    const subscriptionRef = useRef<
        ReturnType<typeof Accelerometer.addListener> | null
    >(null);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const activeRef = useRef(false);
    const mountedRef = useRef(true);

    const cleanup = useCallback(() => {
        activeRef.current = false;

        subscriptionRef.current?.remove();
        subscriptionRef.current = null;

        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const stopSampling = useCallback(() => {
        cleanup();

        setIsSampling(false);

        const samples = samplesRef.current;

        if (samples.length === 0) {
            setError("No motion data was collected. Please try again.");
            setResult(null);
            return;
        }

        const averageMovement = calculateAverageMovement(samples);

        setResult({
            averageMovement,
            intensity: classifyMovement(averageMovement),
            sampleCount: samples.length,
        });
    }, [cleanup]);

    const startSampling = async () => {
        if (activeRef.current) {
            return;
        }

        activeRef.current = true;

        setIsLoading(true);
        setError(null);
        setResult(null);
        setLatestReading(null);
        setSampleCount(0);
        setPermissionGranted(null);

        samplesRef.current = [];

        try {
            const permission =
                await Accelerometer.requestPermissionsAsync();

            if (!mountedRef.current) {
                return;
            }

            setPermissionGranted(permission.granted);

            if (!permission.granted) {
                throw new Error(
                    "Motion permission was denied. Enable motion access in your device settings and try again."
                );
            }

            const isAvailable =
                await Accelerometer.isAvailableAsync();

            if (!mountedRef.current) {
                return;
            }

            if (!isAvailable) {
                throw new Error(
                    "The accelerometer is unavailable on this device."
                );
            }

            if (AppState.currentState !== "active") {
                throw new Error(
                    "Keep the application open while collecting motion data."
                );
            }

            Accelerometer.setUpdateInterval(SAMPLE_INTERVAL);

            subscriptionRef.current = Accelerometer.addListener(
                (reading) => {
                    if (!activeRef.current) {
                        return;
                    }

                    const { x, y, z } = reading;

                    if (
                        !Number.isFinite(x) ||
                        !Number.isFinite(y) ||
                        !Number.isFinite(z)
                    ) {
                        return;
                    }

                    const sample = { x, y, z };

                    samplesRef.current.push(sample);

                    setLatestReading(sample);
                    setSampleCount(samplesRef.current.length);
                }
            );

            setIsSampling(true);

            timerRef.current = setTimeout(
                stopSampling,
                SAMPLE_DURATION
            );

        } catch (err) {
            cleanup();

            if (mountedRef.current) {
                setIsSampling(false);

                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to access the accelerometer."
                );
            }
        } finally {
            if (mountedRef.current) {
                setIsLoading(false);
            }
        }
    };

    useEffect(() => {
        mountedRef.current = true;

        return () => {
            mountedRef.current = false;
            cleanup();
        };
    }, [cleanup]);

    useEffect(() => {
        const subscription = AppState.addEventListener(
            "change",
            (nextAppState) => {
                if (
                    nextAppState !== "active" &&
                    subscriptionRef.current !== null
                ) {
                    stopSampling();
                }
            }
        );

        return () => {
            subscription.remove();
        };
    }, [stopSampling]);

    return {
        isSampling,
        isLoading,
        permissionGranted,
        latestReading,
        result,
        error,
        sampleCount,
        startSampling,
        stopSampling,
    };
}