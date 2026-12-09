
const SNOWDRIFTS = [
    {
        position: [-2.2, -1.92, 0.6],
        scale: [0.85, 0.18, 0.55],
    },
    {
        position: [-2.7, -1.92, 0.9],
        scale: [0.65, 0.12, 0.4],
    },
    {
        position: [2.2, -1.92, 0.5],
        scale: [0.9, 0.2, 0.55],
    },
    {
        position: [2.75, -1.92, 0.8],
        scale: [0.6, 0.13, 0.4],
    },
] as const;

export const SnowGround = () => {
    return (
        <group>
            {/* Заснеженная земля */}
            <mesh
                position={[0, -1.92, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[200, 200]} />
                <meshStandardMaterial
                    color="#c5d5e0"
                    roughness={1}
                    metalness={0}
                />
            </mesh>

            {/* Сугробы около ворот */}
            {SNOWDRIFTS.map((drift, index) => (
                <mesh
                    key={index}
                    position={drift.position}
                    scale={drift.scale}
                >
                    <sphereGeometry args={[1, 32, 16]} />
                    <meshStandardMaterial
                        color="#dce8f0"
                        roughness={1}
                    />
                </mesh>
            ))}
        </group>
    );
};
