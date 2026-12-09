
const METAL_COLOR = '#252a2c';

export const GateLantern = () => {
    return (
        <group>
            {/* Крепление к стене */}
            <mesh position={[0, 0, -0.12]}>
                <boxGeometry args={[0.18, 0.25, 0.06]} />
                <meshStandardMaterial color={METAL_COLOR} metalness={0.8} />
            </mesh>

            {/* Кронштейн */}
            <mesh position={[0, -0.05, 0.12]}>
                <boxGeometry args={[0.06, 0.06, 0.45]} />
                <meshStandardMaterial color={METAL_COLOR} metalness={0.8} />
            </mesh>

            {/* Подвес */}
            <mesh position={[0, -0.18, 0.32]}>
                <cylinderGeometry args={[0.025, 0.025, 0.25, 12]} />
                <meshStandardMaterial color={METAL_COLOR} metalness={0.8} />
            </mesh>

            {/* Корпус фонаря */}
            <group position={[0, -0.5, 0.32]}>
                {/* Светящееся стекло */}
                <mesh>
                    <boxGeometry args={[0.22, 0.3, 0.22]} />
                    <meshStandardMaterial
                        color="#ffca70"
                        emissive="#ff9e38"
                        emissiveIntensity={2}
                        transparent
                        opacity={0.75}
                    />
                </mesh>

                {/* Верх и низ корпуса */}
                {[-0.18, 0.18].map((y) => (
                    <mesh key={y} position={[0, y, 0]}>
                        <boxGeometry args={[0.3, 0.06, 0.3]} />
                        <meshStandardMaterial
                            color={METAL_COLOR}
                            metalness={0.8}
                        />
                    </mesh>
                ))}

                {/* Вертикальные металлические стойки */}
                {[-0.13, 0.13].flatMap((x) =>
                    [-0.13, 0.13].map((z) => (
                        <mesh key={`${x}-${z}`} position={[x, 0, z]}>
                            <boxGeometry args={[0.025, 0.36, 0.025]} />
                            <meshStandardMaterial
                                color={METAL_COLOR}
                                metalness={0.8}
                            />
                        </mesh>
                    ))
                )}

                {/* Реальный источник освещения */}
                <pointLight
                    color="#ff9e48"
                    intensity={12}
                    distance={2.5}
                    decay={2}
                />
            </group>
        </group>
    );
};
