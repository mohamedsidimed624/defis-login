import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Door({ isUnlocked, isShaking }) {
    const leftDoorRef = useRef();
    const rightDoorRef = useRef();
    const shakeOffset = useRef(0);

    useFrame((state) => {
        if (isShaking) {
            // Shake animation
            shakeOffset.current = Math.sin(state.clock.elapsedTime * 50) * 0.05;
            if (leftDoorRef.current) {
                leftDoorRef.current.position.x = -3 + shakeOffset.current;
            }
            if (rightDoorRef.current) {
                rightDoorRef.current.position.x = 3 + shakeOffset.current;
            }
        } else if (isUnlocked) {
            // Opening animation
            if (leftDoorRef.current && leftDoorRef.current.position.x > -6) {
                leftDoorRef.current.position.x -= 0.05;
            }
            if (rightDoorRef.current && rightDoorRef.current.position.x < 6) {
                rightDoorRef.current.position.x += 0.05;
            }
        } else {
            // Reset to closed position
            if (leftDoorRef.current) {
                leftDoorRef.current.position.x = -3;
            }
            if (rightDoorRef.current) {
                rightDoorRef.current.position.x = 3;
            }
        }
    });

    const doorMaterial = (
        <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
            envMapIntensity={1}
        />
    );

    const frameMaterial = (
        <meshStandardMaterial
            color="#2f2f2f"
            metalness={0.6}
            roughness={0.4}
        />
    );

    return (
        <group position={[0, 0, -2]}>
            {/* Light behind the door */}
            <pointLight position={[0, 0, -5]} intensity={5} color="#00ff88" distance={10} />

            {/* Left door */}
            <mesh ref={leftDoorRef} position={[-3, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[3, 8, 0.5]} />
                {doorMaterial}
            </mesh>

            {/* Right door */}
            <mesh ref={rightDoorRef} position={[3, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[3, 8, 0.5]} />
                {doorMaterial}
            </mesh>

            {/* Door frame */}
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[7, 1, 0.6]} />
                {frameMaterial}
            </mesh>
            <mesh position={[0, -4.5, 0]}>
                <boxGeometry args={[7, 1, 0.6]} />
                {frameMaterial}
            </mesh>
            <mesh position={[-3.5, 0, 0]}>
                <boxGeometry args={[0.5, 9, 0.6]} />
                {frameMaterial}
            </mesh>
            <mesh position={[3.5, 0, 0]}>
                <boxGeometry args={[0.5, 9, 0.6]} />
                {frameMaterial}
            </mesh>
        </group>
    );
}
