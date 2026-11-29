"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { GLTF } from "three-stdlib";
import { useGLTF } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";

const MODEL_URL = "/models/japanese_black_pine-transformed.glb";
const DRACO_PATH = "/draco/";

const LIGHT_COLOR = 0x9ecfff;
const MOON_COLOR_A = new THREE.Color(0x9ecfff);
const MOON_COLOR_B = new THREE.Color(0xb3a6ff);

const BASE_Y = -3.9;
const MESH_ROTATION: [number, number, number] = [-Math.PI / 2.5, -0.1, -0.2];

type GLTFResult = GLTF & {
    nodes: {
        Object_2: THREE.Mesh;
        Object_3: THREE.Mesh;
        Object_5: THREE.Mesh;
    };
    materials: {
        Default_1: THREE.MeshStandardMaterial;
        Standardmaterial: THREE.MeshStandardMaterial;
        wire_143224087: THREE.MeshStandardMaterial;
    };
};

export type PineModelConfig = {
    floatAmplitude?: number;
    floatSpeed?: number;
    lightIntensity?: number;
    flickerSpeed?: number;
    light?: number;
    swayAmplitude?: number;
    swaySpeed?: number;
    rotateY?: number;
};

type PineModelProps = {
    config?: PineModelConfig;
    onLoadComplete?: () => void;
};

export function PineModel({ config = {}, onLoadComplete }: PineModelProps) {
    const modelRef = useRef<THREE.Group>(null);
    const lightRef = useRef<THREE.DirectionalLight>(null);
    const moonRef = useRef<THREE.Mesh>(null);

    const {
        floatAmplitude = 0.01,
        floatSpeed = 1,
        lightIntensity = 1,
        flickerSpeed = 1.5,
        light = 0,
    } = config;
    const showMoon = light > 0;

    const texture = useLoader(THREE.TextureLoader, "/moon.webp");
    const { nodes, materials } = useGLTF(MODEL_URL, DRACO_PATH) as unknown as GLTFResult;

    const phaseShift = useMemo(() => Math.random() * Math.PI * 2, []);

    const onLoadRef = useRef(onLoadComplete);
    useEffect(() => {
        onLoadRef.current = onLoadComplete;
    }, [onLoadComplete]);
    useEffect(() => {
        onLoadRef.current?.();
    }, []);

    useFrame(({ clock }) => {
        const time = clock.elapsedTime;

        if (modelRef.current) {
            modelRef.current.position.y =
                BASE_Y + Math.sin(time * floatSpeed + phaseShift) * floatAmplitude;
        }

        if (lightRef.current) {
            lightRef.current.intensity = 1 + lightIntensity + Math.sin(time * flickerSpeed) * 0.9;
        }

        if (moonRef.current) {
            const t = (Math.sin(time * 0.5) + 1) / 2;
            const material = moonRef.current.material as THREE.MeshPhysicalMaterial;
            material.color.copy(MOON_COLOR_A).lerp(MOON_COLOR_B, t);
        }
    });

    return (
        <>
            <directionalLight
                ref={lightRef}
                position={[0, 10, -5]}
                intensity={lightIntensity}
                color={LIGHT_COLOR}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
            />

            {showMoon && (
                <mesh ref={moonRef} position={[0, 1, 0]}>
                    <sphereGeometry args={[1.2, 32, 32]} />
                    <meshPhysicalMaterial
                        map={texture}
                        roughness={0.8}
                        metalness={0.1}
                        emissive={0xaaaaaa}
                        emissiveIntensity={0.2}
                    />
                </mesh>
            )}

            <group
                ref={modelRef}
                scale={[1, 1, 1]}
                position={[0, BASE_Y, 0]}
                rotation={[-0.4, Math.PI / -3, 0]}
                dispose={null}
            >
                <mesh
                    name="Object_2"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_2.geometry}
                    material={materials.Default_1}
                    rotation={MESH_ROTATION}
                />
                <mesh
                    name="Object_3"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_3.geometry}
                    material={materials.Standardmaterial}
                    rotation={MESH_ROTATION}
                />
                <mesh
                    name="Object_5"
                    castShadow
                    receiveShadow
                    geometry={nodes.Object_5.geometry}
                    material={materials.wire_143224087}
                    rotation={MESH_ROTATION}
                />
            </group>
        </>
    );
}

useGLTF.preload(MODEL_URL, DRACO_PATH);