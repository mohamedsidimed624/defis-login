export default function Lighting({ isUnlocked }) {
    return (
        <>
            {/* Base Ambient Light - Increased for better visibility */}
            <ambientLight intensity={0.5} color="#1a1a2e" />

            {/* Main Door Spotlight - Highlights the door directly */}
            <spotLight
                position={[0, 2, 10]}
                angle={0.5}
                penumbra={0.5}
                intensity={2}
                color="#ffffff"
                castShadow
            />

            {/* Warm Key Light */}
            <spotLight
                position={[10, 10, 10]}
                angle={0.3}
                penumbra={1}
                intensity={1.5}
                color="#ffd700"
                castShadow
            />

            {/* Cool Fill Light */}
            <pointLight position={[-10, -10, -10]} intensity={1} color="#4a00e0" />

            {/* Rim Light */}
            <spotLight
                position={[0, 5, -5]}
                angle={0.5}
                penumbra={1}
                intensity={3}
                color="#00ffff"
            />

            {/* Dynamic Unlock Lighting */}
            {isUnlocked && (
                <>
                    <pointLight position={[0, 0, 2]} intensity={5} color="#00ff88" distance={10} />
                    <ambientLight intensity={1} color="#ffffff" />
                </>
            )}
        </>
    );
}
