import gsap from "gsap";
import { useEffect } from "react";

export default function IntroAnimation() {
    useEffect(() => {
        // Cinematic Entrance Timeline
        const tl = gsap.timeline({ delay: 0.4 });

        tl.from(".ironman-text", {
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: "power3.out"
        });

        // Canvas animation (fade + scale)
        tl.from("canvas", {
            opacity: 0,
            scale: 0.96,
            duration: 1.4
        }, "-=0.6"); // Overlap by 0.6s

    }, []);

    return null;
}
