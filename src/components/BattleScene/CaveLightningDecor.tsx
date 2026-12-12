
import { CatmullRomCurve3, Vector3 } from 'three';

type TVector3 = [number, number, number];

const COLORS = {
    metal: '#322a23',
    gold: '#a77b42',
    glass: '#ffdfa2',
    green: '#285f3d',
};

const LIGHT_COLORS = [
    '#ffd47c',
    '#e65f59',
    '#80e9a1',
    '#a6d9ff',
];

// Кривая гирлянды с двумя провисаниями
const garlandCurve = new CatmullRomCurve3([
    new Vector3(5.82, 2.2, -5.3),
    new Vector3(6.0, 1.65, -4),
    new Vector3(5.82, 2.2, -2.8),
    new Vector3(6.0, 1.65, -1.5),
    new Vector3(5.82, 2.2, 0),
]);

const WallLantern = ({
                         position,
                     }: {
    position: TVector3;
}) => (
    <group position={position}>
        {/* Крепление к стене */}
        <mesh position={[0, 0.1, -0.22]}>
            <boxGeometry args={[0.16, 0.34, 0.48]} />
            <meshStandardMaterial color={COLORS.metal} />
        </mesh>

        {/* Стеклянный корпус */}
        <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.42, 0.55, 0.36]} />
            <meshStandardMaterial
                color={COLORS.glass}
                transparent
                opacity={0.25}
                roughness={0.15}
                depthWrite={false}
            />
        </mesh>

        {/* Металлические стойки */}
        {([-0.2, 0.2] as const).map((x) => (
            <mesh key={x} position={[x, 0, 0.28]}>
                <boxGeometry args={[0.045, 0.55, 0.045]} />
                <meshStandardMaterial color={COLORS.metal} />
            </mesh>
        ))}

        {/* Верх и основание */}
        {([-0.3, 0.3] as const).map((y) => (
            <mesh key={y} position={[0, y, 0.08]}>
                <boxGeometry args={[0.52, 0.08, 0.46]} />
                <meshStandardMaterial color={COLORS.metal} />
            </mesh>
        ))}

        {/* Декоративная крыша */}
        <mesh position={[0, 0.39, 0.08]}>
            <coneGeometry args={[0.32, 0.22, 4]} />
            <meshStandardMaterial
                color={COLORS.gold}
                metalness={0.55}
                roughness={0.45}
            />
        </mesh>

        {/* Свет внутри */}
        <mesh position={[0, -0.05, 0.12]}>
            <sphereGeometry args={[0.095, 12, 8]} />
            <meshBasicMaterial color="#ffe29a" />
        </mesh>

        <pointLight
            position={[0, 0, 0.45]}
            color="#ffc77a"
            intensity={4}
            distance={5}
        />
    </group>
);

const Garland = () => (
    <group>
        {/* Основная зелёная гирлянда */}
        <mesh>
            <tubeGeometry
                args={[garlandCurve, 100, 0.055, 6, false]}
            />
            <meshStandardMaterial
                color={COLORS.green}
                roughness={1}
            />
        </mesh>

        {/* Хвойные веточки */}
        {Array.from({ length: 42 }, (_, index) => {
            const point = garlandCurve.getPoint(index / 41);

            return (
                <mesh
                    key={index}
                    position={point}
                    rotation={[
                        0,
                        0,
                        index % 2 === 0 ? 0.5 : -0.5,
                    ]}
                    scale={[1.4, 0.8, 1]}
                >
                    <icosahedronGeometry args={[0.13, 0]} />
                    <meshStandardMaterial
                        color={
                            index % 2 === 0
                                ? '#326c43'
                                : '#234c34'
                        }
                        roughness={1}
                        flatShading
                    />
                </mesh>
            );
        })}

        {/* Светящиеся лампочки */}
        {Array.from({ length: 21 }, (_, index) => {
            const point = garlandCurve.getPoint(index / 20);
            const color = LIGHT_COLORS[index % LIGHT_COLORS.length];

            return (
                <mesh
                    key={index}
                    position={[point.x -0.1, point.y - 0.14, point.z]}
                >
                    <sphereGeometry args={[0.075, 10, 8]} />
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={2}
                        roughness={0.3}
                    />
                </mesh>
            );
        })}
    </group>
);

export const CaveLightingDecor = () => (
    <group>
        {/* Фонари по бокам гостиной */}
        <WallLantern position={[-5.1, 1.3, -5.55]} />
        <WallLantern position={[5.1, 1.3, -5.55]} />

        {/* Рождественская гирлянда на задней стене */}
        <Garland />
    </group>
);
