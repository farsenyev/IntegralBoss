const STONE_COLORS = [
    '#7a8084',
    '#687077',
    '#858b8e',
    '#717a80',
];

// Положение камней боковых колонн
const COLUMN_STONES = Array.from(
    { length: 7 },
    (_, index) => -1.65 + index * 0.44
);

// Положение камней верхней арки
const ARCH_STONES = Array.from(
    { length: 11 },
    (_, index) => {
        const angle = (Math.PI * (index + 0.5)) / 11;
        const radius = 1.65;

        return {
            x: Math.cos(angle) * radius,
            y: 1.25 + Math.sin(angle) * radius,
            rotation: angle + Math.PI / 2,
        };
    }
);

export const StoneBlocks = () => {
    return (
        <group>
            {/* Камни боковых колонн */}
            {[-1.73, 1.73].flatMap((x) =>
                COLUMN_STONES.map((y, index) => (
                    <mesh
                        key={`${x}-${index}`}
                        position={[x, y, 0.41]}
                    >
                        <boxGeometry args={[0.44, 0.4, 0.14]} />
                        <meshStandardMaterial
                            color={STONE_COLORS[index % STONE_COLORS.length]}
                            roughness={0.95}
                        />
                    </mesh>
                ))
            )}

            {/* Камни верхней арки */}
            {ARCH_STONES.map((stone, index) => (
                <mesh
                    key={index}
                    position={[stone.x, stone.y, 0.41]}
                    rotation={[0, 0, stone.rotation]}
                >
                    <boxGeometry args={[0.43, 0.3, 0.14]} />
                    <meshStandardMaterial
                        color={STONE_COLORS[index % STONE_COLORS.length]}
                        roughness={0.95}
                    />
                </mesh>
            ))}
        </group>
    );
};
