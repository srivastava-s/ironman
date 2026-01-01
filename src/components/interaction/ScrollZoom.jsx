import { useFrame } from "@react-three/fiber";
import cameraConfig from "../../config/camera.json";

export default function ScrollZoom() {
    useFrame((state) => {
        // Check for window to avoid SSR errors
        const scroll = typeof window !== 'undefined' ? window.scrollY / 1000 : 0;

        // We only touch Z here, assuming something else might handle base Z or we handle it all.
        // To play nice with other camera logic, we need to know the base position.
        // For now, let's assume this component contributes the offset.
        // But setting state.camera.position.z directly overrides others if running effectively.
        // Ideally this hook returns a value or we combine logic.
        // But per user request structure, it's a component.

        // We'll read the CURRENT base (from resize or default) if possible?
        // Hard to know base without global state. 
        // We will just apply the offset to a known static base or existing position if we assume it was set correctly.
        // Use the config default as base?

        // Let's implement the scroll logic:
        // User snippet: camera.position.z = 6 + scroll * 0.6;
        // We will use that logic but respect mobile offset if we can?
        // Actually, let's stick to the logic provided which sets absolute Z.
        // To support mobile, we might need to check viewport.

        const isMobile = state.viewport.width < 5;
        const baseZ = isMobile ? cameraConfig.mobilePosition[2] : cameraConfig.desktopPosition[2];

        state.camera.position.z = baseZ + (scroll * cameraConfig.scrollZoomStrength);
    });
    return null;
}
