import { Html } from "@react-three/drei";

export default function HologramTag({ position, text }) {
    return (
        <Html position={position} center className="holo-label">
            {text}
        </Html>
    );
}
