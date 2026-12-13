export type MotionSample = {
    x: number;
    y: number;
    z: number;
};

export type MotionIntensity = "Low" | "Moderate" | "High";

export const calculateMagnitude = (
    sample: MotionSample
): number => {
    return Math.sqrt(
        sample.x ** 2 +
        sample.y ** 2 +
        sample.z ** 2
    );
};

export const calculateMotionDeviation = (
    sample: MotionSample
): number => {
    return Math.abs(calculateMagnitude(sample) - 1);
};

export const calculateAverageMovement = (
    samples: MotionSample[]
): number => {
    if (samples.length === 0) {
        return 0;
    }

    const total = samples.reduce(
        (sum, sample) => sum + calculateMotionDeviation(sample),
        0
    );

    return total / samples.length;
};

export const classifyMovement = (
    averageMovement: number
): MotionIntensity => {
    if (averageMovement < 0.05) {
        return "Low";
    }

    if (averageMovement < 0.20) {
        return "Moderate";
    }

    return "High";
};