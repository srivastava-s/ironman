import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import { Suspense, useEffect } from "react";

// Modular Imports
import IronManModel from "./IronManModel";
import Lighting from "./Lighting";
import GroundShadow from "./GroundShadow";
import Effects from "./Effects";
import Atmosphere from "./Atmosphere";
import Particles from "./Particles";

import IntroAnimation from "../interaction/IntroAnimation";
import MagneticField from "../interaction/MagneticField";
import ScrollZoom from "../interaction/ScrollZoom";

import Preloader from "../system/Preloader";
import { usePerformanceManager } from "../system/PerformanceManager";

import cameraConfig from "../../config/camera.json";

function CameraParallax() {
    useFrame((state) => {
        const t = state.clock.elapsedTime;
        state.camera.position.x = Math.sin(t * 0.1) * cameraConfig.parallaxStrength;
        state.camera.lookAt(0, 1.6, 0);
    });
    return null;
}

// Mobile Camera logic is now partly in ScrollZoom or we keep it here as a simpler setup?
// User requested "Mobile Adaptive Camera Scaling" logic previously.
// We can integrate that into a unified CameraController or just let ScrollZoom handle Z and Parallax handle X.
// Combining for safety.

function CameraController() {
    useFrame((state) => {
        const t = state.clock.elapsedTime;
        const scroll = typeof window !== 'undefined' ? window.scrollY / 1000 : 0;

        // Mobile check
        const isMobile = state.viewport.width < 5;
        const baseZ = isMobile ? cameraConfig.mobilePosition[2] : cameraConfig.desktopPosition[2];
        const baseX = isMobile ? cameraConfig.mobilePosition[0] : cameraConfig.desktopPosition[0];
        const baseY = isMobile ? cameraConfig.mobilePosition[1] : cameraConfig.desktopPosition[1];

        // Apply Parallax X
        state.camera.position.x = baseX + Math.sin(t * 0.1) * cameraConfig.parallaxStrength;
        state.camera.position.y = baseY;

        // Apply Zoom + Base Z
        state.camera.position.z = baseZ + (scroll * cameraConfig.scrollZoomStrength);

        state.camera.lookAt(0, 1.6, 0);
    });
    return null;
}

export default function CanvasScene() {
    const { dpr, shadows, postProcessing } = usePerformanceManager();

    return (
        <>
            {/* Intro Logic could be here or inside Canvas if it manipulates scene */}
            {/* IntroAnimation component uses GSAP on DOM elements, so it can be outside or inside. 
               Previous implementation was functional logic hook. */}
            <IntroAnimation />

            <Canvas
                shadows={shadows}
                dpr={dpr}
                camera={{ position: cameraConfig.desktopPosition, fov: cameraConfig.fov }}
                gl={{ antialias: false }}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 2 }}
            >
                <Suspense fallback={<Preloader />}>
                    <CameraController />

                    <Lighting />

                    {/* Magnetic Field wraps atmosphere & particles */}
                    <MagneticField>
                        <Atmosphere />
                        <Particles />
                    </MagneticField>

                    <IronManModel />
                    <GroundShadow />

                    {postProcessing && <Effects />}

                    {/* Using preset environment as fallback (studio.hdr is missing) */}
                    <Environment preset="city" background={false} />



                    <AdaptiveDpr pixelated />
                    <AdaptiveEvents />

                </Suspense>
            </Canvas>
        </>
    );
}
