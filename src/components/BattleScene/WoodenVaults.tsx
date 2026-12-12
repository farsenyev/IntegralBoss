const FLOOR_Y = -1.99;

const HALF_WIDTH = 6.2;
const WALL_HEIGHT = 3.65;
const ARCH_RISE = 2.15;

const ARCH_SEGMENTS = 12;
const ARCH_POSITIONS = [-4.7, -1.7, 1.3];

const WOOD_COLORS = [
    '#60402a',
    '#6c4930',
    '#795237',
];

const getArchPoint = (index: number) => {
    const angle = (index / ARCH_SEGMENTS) * Math.PI;

    return {
        x: HALF_WIDTH * Math.cos(angle),
        y:
            FLOOR_Y +
            WALL_HEIGHT +
            ARCH_RISE * Math.sin(angle),
    };
};

const archSegments = Array.from(
    { length: ARCH_SEGMENTS },
    (_, index) => {
        const start = getArchPoint(index);
        const end = getArchPoint(index + 1);

        const dx = end.x - start.x;
        const dy = end.y - start.y;

        return {
            x: (start.x + end.x) / 2,
            y: (start.y + end.y) / 2,
            length: Math.hypot(dx, dy),
            rotation: -Math.atan2(dx, dy),
        };
    }
);

const WoodenArch = ({ z }: { z: number }) => (
    <group>
        {/* Вертикальные опоры */}
        {([-1, 1] as const).map((side) => (
            <mesh
                key={side}
                position={[
                    side * HALF_WIDTH,
                    FLOOR_Y + WALL_HEIGHT / 2,
                    z,
                ]}
                castShadow
                receiveShadow
            >
                <boxGeometry args={[0.38, WALL_HEIGHT, 0.45]} />
                <meshStandardMaterial
                    color="#60402a"
                    roughness={0.95}
                />
            </mesh>
        ))}

        {/* Изогнутые деревянные балки свода */}
        {archSegments.map((segment, index) => (
            <mesh
                key={index}
                position={[segment.x, segment.y, z]}
                rotation={[0, 0, segment.rotation]}
                castShadow
                receiveShadow
            >
                <boxGeometry
                    args={[0.34, segment.length + 0.12, 0.45]}
                />

                <meshStandardMaterial
                    color={WOOD_COLORS[index % WOOD_COLORS.length]}
                    roughness={0.9}
                />
            </mesh>
        ))}
    </group>
);

export const WoodenVaults = () => {
    const firstZ = ARCH_POSITIONS[0];
    const lastZ = ARCH_POSITIONS[ARCH_POSITIONS.length - 1];

    const centerZ = (firstZ + lastZ) / 2;
    const depth = lastZ - firstZ;

    return (
        <group>
            {/* Поперечные арки */}
            {ARCH_POSITIONS.map((z) => (
                <WoodenArch key={z} z={z} />
            ))}

            {/* Продольные балки вдоль стен */}
            {([-1, 1] as const).map((side) => (
                <mesh
                    key={side}
                    position={[
                        side * HALF_WIDTH,
                        FLOOR_Y + WALL_HEIGHT,
                        centerZ,
                    ]}
                    castShadow
                >
                    <boxGeometry args={[0.4, 0.32, depth + 0.45]} />

                    <meshStandardMaterial
                        color="#4d3222"
                        roughness={0.95}
                    />
                </mesh>
            ))}

            {/* Центральная потолочная балка */}
            <mesh
                position={[
                    0,
                    FLOOR_Y + WALL_HEIGHT + ARCH_RISE,
                    centerZ,
                ]}
                castShadow
            >
                <boxGeometry args={[0.35, 0.3, depth + 0.45]} />

                <meshStandardMaterial
                    color="#503421"
                    roughness={0.95}
                />
            </mesh>
        </group>
    );
};
