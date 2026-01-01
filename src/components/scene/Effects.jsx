import { EffectComposer, Bloom, Vignette, Afterimage } from "@react-three/postprocessing";

export default function Effects() {
    return (
        <EffectComposer multisampling={4}>
            <Bloom
                intensity={0.65}
                luminanceThreshold={0.45}
                luminanceSmoothing={0.2}
                height={600}
            />

            <Vignette eskil={false} offset={0.15} darkness={0.55} />
        </EffectComposer>
    );
}
