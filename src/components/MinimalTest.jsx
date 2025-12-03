import { Canvas } from '@react-three/fiber';

export default function MinimalTest() {
    return (
        <div style={{ width: '100vw', height: '100vh', background: 'blue' }}>
            <Canvas>
                <ambientLight />
                <mesh>
                    <boxGeometry />
                    <meshBasicMaterial color="red" />
                </mesh>
            </Canvas>
            <div style={{ position: 'absolute', top: 0, left: 0, color: 'white', zIndex: 100 }}>
                <h1>Test Overlay</h1>
            </div>
        </div>
    );
}
