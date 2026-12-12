
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, PointLight, Shape } from 'three';

const STONE_COLORS = [
    '#80776c',
    '#918577',
    '#726b63',
    '#a09380',
];

const flameShape = new Shape();

flameShape.moveTo(-0.2, 0);
flameShape.bezierCurveTo(-0.34, 0.28, -0.04, 0.7, 0.04, 1);
flameShape.bezierCurveTo(0.13, 0.68, 0.31, 0.3, 0.2, 0);
flameShape.closePath();

interface IFlameProps {
    position: [number, number, number];
    size: number;
    phase: number;
}

const Flame = ({ position, size, phase }: IFlameProps) => {
    const ref = useRef<Group>(null);

    useFrame(({ clock }) => {
        if (!ref.current) return;

        const t = clock.elapsedTime;

        ref.current.rotation.z =
            Math.sin(t * 5 + phase) * 0.14;

        ref.current.scale.y =
            size * (0.85 + Math.sin(t * 7 + phase) * 0.15);

        ref.current.scale.x =
            size * (1 + Math.sin(t * 4 + phase) * 0.1);
    });

    return (
        <group ref={ref} position={position}>
            {/* Внешнее пламя */}
            <mesh>
                <shapeGeometry args={[flameShape]} />
                <meshBasicMaterial
                    color="#ff6b20"
                    side={2}
                />
            </mesh>

            {/* Яркая середина */}
            <mesh
                position={[0, 0.03, 0.012]}
                scale={[0.55, 0.7, 1]}
            >
                <shapeGeometry args={[flameShape]} />
                <meshBasicMaterial
                    color="#ffe38b"
                    side={2}
                />
            </mesh>
        </group>
    );
};

const Fire = () => {
    const lightRef = useRef<PointLight>(null);

    useFrame(({ clock }) => {
        if (!lightRef.current) return;

        const t = clock.elapsedTime;

        // Мерцание света от огня
        lightRef.current.intensity =
            9 +
            Math.sin(t * 7) * 1.4 +
            Math.sin(t * 11) * 0.7;
    });

    return (
        <group>
            {/* Поленья */}
            {[-1, 1].map((side) => (
                <mesh
                    key={side}
                    position={[side * 0.13, 0.3, 0.4]}
                    rotation={[0, 0, Math.PI / 2 + side * 0.25]}
                    castShadow
                >
                    <cylinderGeometry args={[0.12, 0.14, 1.05, 10]} />
                    <meshStandardMaterial
                        color="#4b2917"
                        roughness={1}
                    />
                </mesh>
            ))}

            {/* Языки пламени */}
            <Flame position={[-0.38, 0.38, 0.46]} size={0.65} phase={0} />
            <Flame position={[0, 0.36, 0.43]} size={0.95} phase={1.5} />
            <Flame position={[0.32, 0.4, 0.45]} size={0.72} phase={2.8} />

            <pointLight
                ref={lightRef}
                position={[0, 0.9, 0.85]}
                color="#ff9b4a"
                intensity={9}
                distance={7}
                decay={2}
            />
        </group>
    );
};

const Candle = ({ x }: { x: number }) => (
    <group position={[x, 2.48, 0.35]}>
        {/* Свеча */}
        <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.09, 0.26, 12]} />
            <meshStandardMaterial color="#f0dfb8" />
        </mesh>

        {/* Фитиль */}
        <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.065, 6]} />
            <meshStandardMaterial color="#26201c" />
        </mesh>

        {/* Маленькое пламя */}
        <mesh position={[0, 0.23, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshBasicMaterial color="#ffd47a" />
        </mesh>
    </group>
);

export const Fireplace = () => (
    <group>
        {/* Каменная задняя стенка */}
        <mesh position={[0, 1.1, -0.28]} castShadow>
            <boxGeometry args={[2.4, 2.15, 0.45]} />
            <meshStandardMaterial color="#514d49" roughness={1} />
        </mesh>

        {/* Тёмная топка */}
        <mesh position={[0, 0.9, 0.01]}>
            <boxGeometry args={[1.75, 1.48, 0.08]} />
            <meshStandardMaterial color="#17100d" />
        </mesh>

        {/* Боковые каменные колонны */}
        {([-1, 1] as const).map((side) => (
            <group key={side}>
                {[0.35, 0.78, 1.21, 1.64].map((y, index) => (
                    <mesh
                        key={index}
                        position={[side * 1.04, y, 0.22]}
                        rotation={[0, 0, side * (index % 2 ? 0.025 : -0.02)]}
                        castShadow
                    >
                        <boxGeometry args={[0.43, 0.43, 0.68]} />
                        <meshStandardMaterial
                            color={STONE_COLORS[(index + (side + 1)) % STONE_COLORS.length]}
                            roughness={1}
                            flatShading
                        />
                    </mesh>
                ))}
            </group>
        ))}

        {/* Каменная перемычка */}
        <mesh position={[0, 1.94, 0.23]} castShadow>
            <boxGeometry args={[2.55, 0.36, 0.75]} />
            <meshStandardMaterial color="#8c8071" roughness={1} />
        </mesh>

        {/* Массивная каминная полка */}
        <mesh position={[0, 2.24, 0.3]} castShadow>
            <boxGeometry args={[2.85, 0.2, 1]} />
            <meshStandardMaterial color="#9b8973" roughness={0.9} />
        </mesh>

        {/* Каменный подиум */}
        <mesh position={[0, 0.12, 0.3]} receiveShadow>
            <boxGeometry args={[2.45, 0.25, 1.05]} />
            <meshStandardMaterial color="#71685e" roughness={1} />
        </mesh>

        <Fire />

        {/* Свечи на каминной полке */}
        <Candle x={-0.85} />
        <Candle x={0.85} />
    </group>
);
