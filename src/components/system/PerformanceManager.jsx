import { useState, useEffect } from "react";
import { getGPUTier } from "detect-gpu";
import config from "../../config/performance.json";

export function usePerformanceManager() {
    const [performanceState, setPerformanceState] = useState({
        dpr: config.tiers.high.dpr,
        shadows: config.tiers.high.shadows,
        postProcessing: config.tiers.high.postProcessing,
        tier: 3
    });

    useEffect(() => {
        (async () => {
            const tierData = await getGPUTier();
            const isLowEnd = tierData.tier <= config.gpuTierThreshold || tierData.isMobile;

            const settings = isLowEnd ? config.tiers.low : config.tiers.high;

            setPerformanceState({
                ...settings,
                tier: tierData.tier
            });
        })();
    }, []);

    return performanceState;
}

export default function PerformanceManager({ children }) {
    // If used as a component to wrap Canvas or similar?
    // Usually logic like this is hook.
    // I will export component for structure compliance but it might just be valid to use the hook.
    return children;
}
