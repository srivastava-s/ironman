
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Color } from "three";
import * as Tone from "tone";
import { useAtom } from "jotai";
import { activeCharacter } from "../../state/characterStore";
import HologramTag from "../ui/HologramTag";

let analyser;

export async function enableAudio() {
    // Check if Context is started
    if (Tone.context.state !== 'running') {
        await Tone.start();
    }
    const mic = new Tone.UserMedia();
    await mic.open();
    analyser = new Tone.Analyser("fft", 32);
    mic.connect(analyser);
    console.log("Audio Enabled");
}


export default function IronManModel() {
    const ref = useRef();
    const [speed, setSpeed] = useState(0.35);
    const [character] = useAtom(activeCharacter);

    // Load the model
    // ⬅️ THIS is what defines `scene`
    // const { scene } = useGLTF("/models/ironman.glb"); 
    // FALLBACK: Procedural Group used because file is missing.

    // Touch Interaction State
    const [isTouching, setIsTouching] = useState(false);

    // Audio / Animation Frame Loop
    useFrame((state, delta) => {
        // Safety check
        if (!ref.current) return;

        // Rotation
        const currentSpeed = isTouching ? 0 : speed;
        ref.current.rotation.y += delta * currentSpeed;

        // Shimmer + Audio logic (Inline for safety)
        const t = state.clock.elapsedTime;
        let audioLevel = 0;
        if (analyser) {
            const data = analyser.getValue();
            const arr = data instanceof Float32Array ? data : new Float32Array(data);
            const maxVal = Math.max(...arr);
            audioLevel = Math.max(0, (maxVal + 100) / 100);
        }

        // Traverse Procedural Group
        if (ref.current) {
            ref.current.traverse((node) => {
                if (node.isMesh) {
                    node.castShadow = true;
                    node.receiveShadow = true;

                    // Shimmer
                    if (node.material.metalness === 1) {
                        node.material.roughness = 0.18 + Math.sin(t * 0.3) * 0.02;
                    }
                    // Audio
                    if (analyser && node.material.emissiveIntensity !== undefined && node.material.emissiveIntensity > 1.0) {
                        node.material.emissiveIntensity = 1.5 + (audioLevel * 3);
                    }
                }
            });
        }
    });

    // PROCEDURAL MATERIALS with GLOW (Distinct for each variant)
    // MK-42: Classic bright red and gold with blue glow
    // MK-50: Darker crimson and bronze with purple glow
    const isMK50 = character === 'ironman_mk50';

    const armorRed = new THREE.MeshStandardMaterial({
        color: isMK50 ? '#8b0000' : '#c41e3a', // MK-50: Dark red, MK-42: Bright red
        roughness: 0.18,
        metalness: 1,
        envMapIntensity: 1.5,
    })

    const armorGold = new THREE.MeshStandardMaterial({
        color: isMK50 ? '#b8860b' : '#ffd700', // MK-50: Dark gold/bronze, MK-42: Bright gold
        roughness: 0.18,
        metalness: 1,
        envMapIntensity: 1.5,
    })

    const glowMaterial = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: new Color(isMK50 ? "#9d4edd" : "#78c8ff"), // MK-50: Purple glow, MK-42: Blue glow
        emissiveIntensity: isMK50 ? 2.2 : 1.8, // MK-50 glows brighter
        toneMapped: false
    })

    // Different proportions for variants
    const scale = isMK50 ? 2.0 : 1.8; // MK-50 is larger - reasonable scale
    const headSize = isMK50 ? [0.28, 0.38, 0.32] : [0.25, 0.35, 0.3];
    const torsoSize = isMK50 ? [0.55, 0.65, 0.32] : [0.5, 0.6, 0.3];


    return (
        <group
            ref={ref}
            position={[0, -1.1, 0]}
            onPointerOver={() => setSpeed(0.75)}
            onPointerOut={() => setSpeed(0.35)}
            onPointerDown={() => { setIsTouching(true); setSpeed(0); }}
            onPointerUp={() => { setIsTouching(false); setSpeed(0.35); }}
        >
            <HologramTag position={[0.6, 2.1, 0]} text="ARC REACTOR" />
            <HologramTag position={[-0.8, 1.4, 0]} text="VIBRANIUM ALLOY" />

            {/* PROCEDURAL FALLBACK MESHES */}
            {/* Head */}
            <mesh material={armorGold} position={[0, 1.7, 0]} castShadow receiveShadow scale={scale}>
                <boxGeometry args={headSize} />
                {/* Eyes */}
                <mesh material={glowMaterial} position={[0.06, 0.05, 0.155]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[0.05, 0.02]} />
                </mesh>
                <mesh material={glowMaterial} position={[-0.06, 0.05, 0.155]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[0.05, 0.02]} />
                </mesh>
            </mesh>

            {/* Torso */}
            <mesh material={armorRed} position={[0, 1.2, 0]} castShadow receiveShadow scale={scale}>
                <boxGeometry args={torsoSize} />
            </mesh>

            {/* Chest Reactor */}
            <mesh material={glowMaterial} position={[0, 1.35, 0.16]} rotation={[0, 0, 0]} scale={scale}>
                <circleGeometry args={[isMK50 ? 0.1 : 0.08, 32]} />
            </mesh>

            {/* Arms */}
            <mesh material={armorGold} position={[-0.35, 1.2, 0]} castShadow scale={scale}>
                <cylinderGeometry args={[0.1, 0.1, 0.6]} />
            </mesh>
            <mesh material={armorGold} position={[0.35, 1.2, 0]} castShadow scale={scale}>
                <cylinderGeometry args={[0.1, 0.1, 0.6]} />
            </mesh>
            {/* Legs */}
            <mesh material={armorRed} position={[-0.15, 0.5, 0]} castShadow scale={scale}>
                <boxGeometry args={[0.18, 0.8, 0.25]} />
            </mesh>
            <mesh material={armorRed} position={[0.15, 0.5, 0]} castShadow scale={scale}>
                <boxGeometry args={[0.18, 0.8, 0.25]} />
            </mesh>
        </group>
    )
}

// optional — prevents reload download

