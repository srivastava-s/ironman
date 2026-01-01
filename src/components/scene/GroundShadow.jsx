import { ContactShadows } from "@react-three/drei";

export default function GroundShadow() {
    return (
        <ContactShadows
            opacity={0.35}
            scale={10}
            blur={2.5}
            far={4}
            resolution={1024}
        />
    );
}
