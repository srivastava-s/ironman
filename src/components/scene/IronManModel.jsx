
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

    // PROCEDURAL MATERIALS with GLOW (Restored)
    const armorRed = new THREE.MeshStandardMaterial({
        color: character === 'ironman_mk50' ? '#8b0000' : '#700000',
        roughness: 0.18, metalness: 1, envMapIntensity: 1.5,
    })
    const armorGold = new THREE.MeshStandardMaterial({
        color: character === 'ironman_mk50' ? '#ffd700' : '#c5a000',
        roughness: 0.18, metalness: 1, envMapIntensity: 1.5,
    })
    const glowMaterial = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: new Color("#78c8ff"),
        emissiveIntensity: 1.8,
        toneMapped: false
    })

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
            <mesh material={armorGold} position={[0, 1.7, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.25, 0.35, 0.3]} />
                {/* Eyes */}
                <mesh material={glowMaterial} position={[0.06, 0.05, 0.155]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[0.05, 0.02]} />
                </mesh>
                <mesh material={glowMaterial} position={[-0.06, 0.05, 0.155]} rotation={[0, 0, 0]}>
                    <planeGeometry args={[0.05, 0.02]} />
                </mesh>
            </mesh>

            {/* Torso */}
            <mesh material={armorRed} position={[0, 1.2, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.5, 0.6, 0.3]} />
            </mesh>

            {/* Chest Reactor */}
            <mesh material={glowMaterial} position={[0, 1.35, 0.16]} rotation={[0, 0, 0]}>
                <circleGeometry args={[0.08, 32]} />
            </mesh>

            {/* Arms */}
            <mesh material={armorGold} position={[-0.35, 1.2, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.6]} /></mesh>
            <mesh material={armorGold} position={[0.35, 1.2, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.6]} /></mesh>
            {/* Legs */}
            <mesh material={armorRed} position={[-0.15, 0.5, 0]} castShadow><boxGeometry args={[0.18, 0.8, 0.25]} /></mesh>
            <mesh material={armorRed} position={[0.15, 0.5, 0]} castShadow><boxGeometry args={[0.18, 0.8, 0.25]} /></mesh>
        </group>
    )
}

// optional — prevents reload download
// useGLTF.preload("/models/ironman.glb");

