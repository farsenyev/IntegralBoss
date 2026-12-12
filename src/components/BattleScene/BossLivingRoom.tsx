import {ChristmasTree} from "./ChristmasTree.tsx";
import {Bookshelf} from "./Bookshelf.tsx";
import {Fireplace} from "./Fireplace.tsx";

const FLOOR_Y = -1.99;

const Armchair = () => (
    <group position={[3.1, FLOOR_Y, -2.4]} rotation={[0, -0.25, 0]}>
        {/* Сиденье */}
        <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[1.4, 0.4, 1.15]} />
            <meshStandardMaterial color="#793b38" roughness={0.95} />
        </mesh>

        {/* Спинка */}
        <mesh position={[0, 1.2, -0.46]} castShadow>
            <boxGeometry args={[1.4, 1.5, 0.3]} />
            <meshStandardMaterial color="#86413b" roughness={0.95} />
        </mesh>

        {/* Подлокотники */}
        {[-0.65, 0.65].map((x) => (
            <mesh key={x} position={[x, 0.85, 0.05]} castShadow>
                <boxGeometry args={[0.24, 0.4, 1.2]} />
                <meshStandardMaterial color="#61332d" />
            </mesh>
        ))}

        {/* Деревянные ножки */}
        {[-0.5, 0.5].flatMap((x) =>
            [-0.38, 0.38].map((z) => (
                <mesh key={`${x}-${z}`} position={[x, 0.17, z]}>
                    <cylinderGeometry args={[0.07, 0.085, 0.34, 8]} />
                    <meshStandardMaterial color="#493021" />
                </mesh>
            ))
        )}
    </group>
);

export const BossLivingRoom = () => (
    <group>

        <group position={[-3.2, FLOOR_Y, -2.8]}>
            <Fireplace />
        </group>
        <Armchair />
        <group position={[4.5, FLOOR_Y, -4]}>
            <ChristmasTree />
        </group>

        <group
            position={[-5.3, FLOOR_Y, 0.6]}
            rotation={[0, 1.5, 0]}
        >
            <Bookshelf />
        </group>
    </group>
);
