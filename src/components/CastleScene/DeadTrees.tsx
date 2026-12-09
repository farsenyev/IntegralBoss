
const BRANCHES = [
    { y: 1.0, angle: -0.95, length: 0.95 },
    { y: 1.35, angle: 0.85, length: 0.9 },
    { y: 1.75, angle: -0.75, length: 0.8 },
    { y: 2.1, angle: 0.9, length: 0.7 },
    { y: 2.45, angle: -0.55, length: 0.5 },
];

const WOOD_COLOR = '#302a2b';

export const DeadTree = () => {
    return (
        <group>
            {/* Основной ствол */}
            <mesh position={[0, 1.5, 0]}>
                <cylinderGeometry args={[0.025, 0.18, 3, 9]} />
                <meshStandardMaterial
                    color={WOOD_COLOR}
                    roughness={0.95}
                />
            </mesh>

            {/* Ветки */}
            {BRANCHES.map((branch, index) => (
                <group
                    key={index}
                    position={[0, branch.y, 0]}
                    rotation={[0, 0, branch.angle]}
                >
                    <mesh position={[0, branch.length / 2, 0]}>
                        <cylinderGeometry
                            args={[0.012, 0.065, branch.length, 7]}
                        />
                        <meshStandardMaterial
                            color={WOOD_COLOR}
                            roughness={0.95}
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
};
