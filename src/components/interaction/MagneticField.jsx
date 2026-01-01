import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function MagneticField({ children, strength = 0.2 }) {
    const ref = useRef();

    useFrame(({ mouse }) => {
        if (ref.current) {
            // Move opposite or with mouse? User snippet says "mouse.x * strength"
            // Usually magnetic is attractive.
            ref.current.position.x = mouse.x * strength;
            ref.current.position.y = mouse.y * strength * 0.5;
        }
    });

    return <group ref={ref}>{children}</group>;
}
