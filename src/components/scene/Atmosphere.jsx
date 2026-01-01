import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Atmosphere() {
    const ref = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (ref.current) {
            ref.current.position.z = -3;
            ref.current.rotation.z = Math.sin(t * 0.1) * 0.02;
        }
    });

    return (
        <mesh ref={ref} position={[0, 0, -2]}>
            <planeGeometry args={[12, 8]} />
            <meshStandardMaterial
                transparent
                opacity={0.15}
                color="#aab5ff"
            />
        </mesh>
    );
}
