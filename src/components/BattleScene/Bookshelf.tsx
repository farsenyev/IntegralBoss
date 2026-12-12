
const WOOD = '#493021';
const WOOD_DARK = '#291a13';
const GOLD = '#bd9254';

const BOOK_COLORS = [
    '#713b35',
    '#294e48',
    '#68507e',
    '#986c3c',
    '#34496b',
    '#6a333e',
    '#52613a',
];

const SHELVES = [0.38, 1.24, 2.1];

const Books = ({ shelfY }: { shelfY: number }) => (
    <group>
        {Array.from({ length: 12 }, (_, index) => {
            const height = 0.56 + (index % 4) * 0.055;
            const width = 0.13 + (index % 3) * 0.012;
            const color = BOOK_COLORS[index % BOOK_COLORS.length];

            return (
                <group
                    key={index}
                    position={[
                        -0.92 + index * 0.166,
                        shelfY + 0.045 + height / 2,
                        0.09,
                    ]}
                    rotation={[0, 0, (index % 5 - 2) * 0.018]}
                >
                    {/* Переплёт книги */}
                    <mesh castShadow>
                        <boxGeometry args={[width, height, 0.34]} />
                        <meshStandardMaterial
                            color={color}
                            roughness={0.9}
                        />
                    </mesh>

                    {/* Золотые полосы на корешке */}
                    {[-0.32, 0.32].map((offset) => (
                        <mesh
                            key={offset}
                            position={[0, height * offset, 0.178]}
                        >
                            <boxGeometry args={[width + 0.008, 0.018, 0.012]} />
                            <meshStandardMaterial
                                color={GOLD}
                                metalness={0.5}
                                roughness={0.4}
                            />
                        </mesh>
                    ))}

                    {/* Центральное украшение */}
                    <mesh position={[0, 0, 0.178]}>
                        <boxGeometry args={[0.045, 0.1, 0.012]} />
                        <meshStandardMaterial color={GOLD} />
                    </mesh>
                </group>
            );
        })}
    </group>
);

const PotionBottle = ({
                          position,
                          color,
                      }: {
    position: [number, number, number];
    color: string;
}) => (
    <group position={position}>
        {/* Стеклянная колба */}
        <mesh position={[0, 0.22, 0]} castShadow>
            <sphereGeometry args={[0.18, 16, 12]} />
            <meshStandardMaterial
                color={color}
                transparent
                opacity={0.85}
                roughness={0.15}
                emissive={color}
                emissiveIntensity={0.35}
            />
        </mesh>

        {/* Горлышко */}
        <mesh position={[0, 0.41, 0]}>
            <cylinderGeometry args={[0.065, 0.085, 0.2, 12]} />
            <meshStandardMaterial color={color} transparent opacity={0.8} />
        </mesh>

        {/* Пробка */}
        <mesh position={[0, 0.54, 0]}>
            <cylinderGeometry args={[0.085, 0.07, 0.12, 10]} />
            <meshStandardMaterial color="#89623d" />
        </mesh>
    </group>
);

const Scroll = () => (
    <group position={[0.45, 0.56, 0.08]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.55, 16]} />
            <meshStandardMaterial color="#d5bc86" roughness={0.95} />
        </mesh>

        {[-0.29, 0.29].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
                <cylinderGeometry args={[0.13, 0.13, 0.055, 16]} />
                <meshStandardMaterial color="#9b7142" />
            </mesh>
        ))}
    </group>
);

export const Bookshelf = () => (
    <group>
        {/* Задняя деревянная панель */}
        <mesh position={[0, 1.55, -0.28]} receiveShadow>
            <boxGeometry args={[2.06, 2.92, 0.12]} />
            <meshStandardMaterial color={WOOD_DARK} roughness={1} />
        </mesh>

        {/* Боковые стойки */}
        {[-1.08, 1.08].map((x) => (
            <mesh
                key={x}
                position={[x, 1.55, 0]}
                castShadow
            >
                <boxGeometry args={[0.18, 3.1, 0.7]} />
                <meshStandardMaterial color={WOOD} roughness={0.85} />
            </mesh>
        ))}

        {/* Горизонтальные полки */}
        {SHELVES.map((y) => (
            <mesh key={y} position={[0, y, 0]} castShadow>
                <boxGeometry args={[2.2, 0.1, 0.7]} />
                <meshStandardMaterial color={WOOD} roughness={0.85} />
            </mesh>
        ))}

        {/* Верхняя декоративная планка */}
        <mesh position={[0, 3.08, 0.06]} castShadow>
            <boxGeometry args={[2.42, 0.21, 0.8]} />
            <meshStandardMaterial color={WOOD} />
        </mesh>

        {/* Золотая отделка */}
        <mesh position={[0, 3.09, 0.47]}>
            <boxGeometry args={[2.15, 0.025, 0.015]} />
            <meshStandardMaterial color={GOLD} metalness={0.6} />
        </mesh>

        {/* Книги на двух верхних полках */}
        <Books shelfY={SHELVES[1]} />
        <Books shelfY={SHELVES[2]} />

        {/* Нижняя полка: зелья и свиток */}
        <group position={[0, SHELVES[0], 0]}>
            <PotionBottle
                position={[-0.65, 0.05, 0.08]}
                color="#5de28c"
            />

            <PotionBottle
                position={[-0.15, 0.05, 0.08]}
                color="#a17bfa"
            />

            <Scroll />
        </group>
    </group>
);
