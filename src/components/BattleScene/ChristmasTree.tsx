
import { Shape } from 'three';

const GREEN = ['#244d35', '#2c633c', '#347044', '#3b7848'];
const ORNAMENTS = ['#bf3338', '#e4bc62', '#b9dbe5'];

const TIERS = [
    { y: 1.0, radius: 0.95, height: 1.3 },
    { y: 1.48, radius: 0.78, height: 1.15 },
    { y: 1.96, radius: 0.58, height: 1.1 },
    { y: 2.36, radius: 0.4, height: 0.9 },
];

const ORNAMENT_ROWS = [
    { y: 0.75, radius: 0.69 },
    { y: 1.25, radius: 0.56 },
    { y: 1.74, radius: 0.43 },
    { y: 2.2, radius: 0.29 },
];

const starShape = new Shape();

for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? 0.25 : 0.11;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
}

starShape.closePath();

const Present = ({
                     position,
                     color,
                 }: {
    position: [number, number, number];
    color: string;
}) => (
    <group position={position}>
        <mesh castShadow>
            <boxGeometry args={[0.5, 0.4, 0.46]} />
            <meshStandardMaterial color={color} roughness={0.85} />
        </mesh>

        <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[0.53, 0.07, 0.49]} />
            <meshStandardMaterial color={color} />
        </mesh>

        {/* Ленты */}
        <mesh>
            <boxGeometry args={[0.09, 0.45, 0.48]} />
            <meshStandardMaterial color="#e5c785" />
        </mesh>

        <mesh>
            <boxGeometry args={[0.52, 0.45, 0.09]} />
            <meshStandardMaterial color="#e5c785" />
        </mesh>
    </group>
);

export const ChristmasTree = () => (
    <group>
        {/* Ствол */}
        <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.18, 1.2, 8]} />
            <meshStandardMaterial color="#593922" />
        </mesh>

        {/* Ярусы ветвей */}
        {TIERS.map((tier, index) => (
            <mesh
                key={index}
                position={[0, tier.y, 0]}
                rotation={[0, index * 0.35, 0]}
                castShadow
            >
                <coneGeometry args={[tier.radius, tier.height, 9]} />
                <meshStandardMaterial
                    color={GREEN[index]}
                    roughness={1}
                    flatShading
                />
            </mesh>
        ))}

        {/* Ёлочные игрушки */}
        {ORNAMENT_ROWS.flatMap((row, rowIndex) =>
            Array.from({ length: 7 }, (_, index) => {
                const angle =
                    (index / 7) * Math.PI * 2 +
                    rowIndex * 0.38;

                return (
                    <mesh
                        key={`${rowIndex}-${index}`}
                        position={[
                            Math.cos(angle) * row.radius,
                            row.y,
                            Math.sin(angle) * row.radius,
                        ]}
                    >
                        <sphereGeometry args={[0.075, 10, 8]} />
                        <meshStandardMaterial
                            color={ORNAMENTS[(index + rowIndex) % 3]}
                            metalness={0.35}
                            roughness={0.3}
                        />
                    </mesh>
                );
            })
        )}

        {/* Золотая звезда */}
        <mesh position={[0, 2.92, 0.04]} castShadow>
            <extrudeGeometry
                args={[
                    starShape,
                    {
                        depth: 0.08,
                        bevelEnabled: true,
                        bevelThickness: 0.025,
                        bevelSize: 0.02,
                        bevelSegments: 1,
                    },
                ]}
            />
            <meshStandardMaterial
                color="#f0cb67"
                emissive="#b98524"
                emissiveIntensity={0.8}
                metalness={0.5}
                roughness={0.3}
            />
        </mesh>

        {/* Подарки */}
        <Present
            position={[-0.58, 0.2, 0.48]}
            color="#9d3037"
        />
        <Present
            position={[0.48, 0.2, 0.6]}
            color="#2a6b63"
        />
        <Present
            position={[0.05, 0.2, -0.65]}
            color="#72539b"
        />

        {/* Тёплая подсветка */}
        <pointLight
            position={[0, 1.6, 0.5]}
            color="#ffd184"
            intensity={5}
            distance={4}
        />
    </group>
);
