import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Background() {
    const starsRef = useRef();

    // Create starfield
    const starPositions = useMemo(() => {
        const positions = new Float32Array(1000 * 3);
        for (let i = 0; i < 1000; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 20;
        }
        return positions;
    }, []);

    useFrame((state) => {
        if (starsRef.current) {
            starsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
        }
    });

    return (
        <>
            {/* Starfield */}
            <points ref={starsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={1000}
                        array={starPositions}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.05}
                    color="#ffffff"
                    transparent
                    opacity={0.6}
                    sizeAttenuation
                />
            </points>

            {/* Background wall */}
            <mesh position={[0, 0, -10]}>
                <planeGeometry args={[30, 30]} />
                <meshStandardMaterial
                    color="#0f0f19"
                    metalness={0.2}
                    roughness={0.9}
                />
            </mesh>

            {/* Atmospheric fog planes */}
            <mesh position={[0, 0, -8]} rotation={[0, 0, Math.PI / 4]}>
                <planeGeometry args={[20, 20]} />
                <meshBasicMaterial
                    color="#1a1a2e"
                    transparent
                    opacity={0.1}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </>
    );
}
