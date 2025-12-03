import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function Ring({
    radius,
    tube,
    color,
    rotation,
    tilt,
    onRotate,
    ringIndex,
    isUnlocked
}) {
    const ringRef = useRef();
    const [isDragging, setIsDragging] = useState(false);
    const [hovered, setHovered] = useState(false);
    const { camera, gl } = useThree();

    const lastMouseAngle = useRef(0);

    // Idle animation
    useFrame((state) => {
        if (!isDragging && !isUnlocked && ringRef.current) {
            // Gentle idle sway
            ringRef.current.rotation.z = (rotation * Math.PI / 180) + Math.sin(state.clock.elapsedTime * 0.5 + ringIndex) * 0.05;
        } else if (isDragging && ringRef.current) {
            // Ensure visual sync during drag
            ringRef.current.rotation.z = rotation * Math.PI / 180;
        }
    });

    const handlePointerDown = (e) => {
        e.stopPropagation();
        setIsDragging(true);
        gl.domElement.style.cursor = 'grabbing';

        const point = e.point;
        // Calculate angle relative to center (0,0)
        lastMouseAngle.current = Math.atan2(point.y, point.x);
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return;
        e.stopPropagation();

        const point = e.point;
        const mouseAngle = Math.atan2(point.y, point.x);

        // Calculate delta
        let deltaAngle = mouseAngle - lastMouseAngle.current;

        // Handle wrap-around for smooth continuous rotation
        if (deltaAngle > Math.PI) deltaAngle -= 2 * Math.PI;
        if (deltaAngle < -Math.PI) deltaAngle += 2 * Math.PI;

        // Convert to degrees
        const deltaDegrees = deltaAngle * (180 / Math.PI);

        let newRotation = rotation + deltaDegrees;

        // Normalize to 0-360
        newRotation = (newRotation % 360 + 360) % 360;

        onRotate(ringIndex, newRotation);
        lastMouseAngle.current = mouseAngle;
    };

    const handlePointerUp = () => {
        setIsDragging(false);
        gl.domElement.style.cursor = hovered ? 'grab' : 'auto';
    };

    return (
        <mesh
            ref={ringRef}
            rotation={[tilt, 0, rotation * Math.PI / 180]}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(true);
                gl.domElement.style.cursor = 'grab';
            }}
            onPointerOut={(e) => {
                e.stopPropagation();
                setHovered(false);
                if (!isDragging) gl.domElement.style.cursor = 'auto';
            }}
        >
            <torusGeometry args={[radius, tube, 32, 100]} />
            <meshStandardMaterial
                color={color}
                metalness={0.95}
                roughness={0.1}
                emissive={color}
                emissiveIntensity={hovered ? 0.8 : 0.1}
                envMapIntensity={1.5}
            />
            {/* Visual Marker (Gem) */}
            <mesh position={[radius, 0, 0]}>
                <sphereGeometry args={[tube * 1.5, 16, 16]} />
                <meshStandardMaterial
                    color="#00ff88"
                    emissive="#00ff88"
                    emissiveIntensity={2}
                    toneMapped={false}
                />
            </mesh>
        </mesh>
    );
}

export default function OrbitalRings({ rotations, onRotationChange, isUnlocked }) {
    // Ring configurations: [radius, tube, color, tilt]
    const ringConfigs = [
        [2.5, 0.08, '#cd7f32', Math.PI / 6],      // Bronze - smallest
        [3.0, 0.1, '#b87333', Math.PI / 4],       // Copper
        [3.5, 0.12, '#c0c0c0', Math.PI / 3],      // Silver
        [4.0, 0.15, '#4a4a4a', Math.PI / 2.5],    // Dark Steel - largest
    ];

    return (
        <group position={[0, 0, 0]}>
            {/* Central glowing sphere */}
            <mesh>
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshStandardMaterial
                    color="#ffaa00"
                    emissive="#ffaa00"
                    emissiveIntensity={isUnlocked ? 2 : 0.8}
                    metalness={0.5}
                    roughness={0.3}
                />
            </mesh>

            {/* Orbital rings */}
            {ringConfigs.map((config, index) => (
                <Ring
                    key={index}
                    radius={config[0]}
                    tube={config[1]}
                    color={config[2]}
                    tilt={config[3]}
                    rotation={rotations[index]}
                    onRotate={onRotationChange}
                    ringIndex={index}
                    isUnlocked={isUnlocked}
                />
            ))}
        </group>
    );
}
