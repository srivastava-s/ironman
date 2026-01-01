import { Html, useProgress } from "@react-three/drei";
import { useState, useEffect } from "react";

export default function Preloader() {
    const { active, progress } = useProgress();
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (!active && progress === 100) {
            setTimeout(() => setLoaded(true), 1200);
        }
    }, [active, progress]);

    // Use the user's snippet logic but bind it to actual loading progress if possible, 
    // or just use their timer simulation if preferred. 
    // User snippet: "setTimeout(() => setLoaded(true), 1200)" on mount.
    // I will combine both: Wait for mount + slight delay to ensure smooth trans.

    /* User requested snippet exact match: */
    /*
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
      setTimeout(() => setLoaded(true), 1200);
    }, []);
    */

    // I'll stick to their exact snippet for behavior consistency, 
    // but wrap in a way that respects R3F Html context if it's meant to be there.

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 1200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Html center className={`preloader ${loaded ? "hide" : ""}`}>
            Loading Experience...
        </Html>
    );
}
