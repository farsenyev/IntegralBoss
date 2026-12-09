import {LEAF_WIDTH} from "./gateGeometry.ts";

interface GateHardwareProps {
    side: 'left' | 'right';
}

const halfWidth = LEAF_WIDTH / 2

export const GateHardware = ({ side }: GateHardwareProps) => {
    const hingeX = side === 'left' ? -halfWidth  : halfWidth ;
    const ringX = side === 'left' ? halfWidth - 0.33 : -halfWidth + 0.33;
    const ringTopY = -0.35;
    const ringY = -0.47;
    const mountZ = 0.18;
    const ringZ = 0.19;

    return (
        <group>
            {/* Петли */}
            {[-0.9, 1.05].map((y) => (
                <mesh
                    key={y}
                    position={[hingeX, y, 0.1]}
                >
                    <cylinderGeometry args={[0.05, 0.05, 0.28, 12]} />
                    <meshStandardMaterial
                        color="#25282a"
                        metalness={0.75}
                        roughness={0.4}
                    />
                </mesh>
            ))}

            {/* Верхнее крепление кольца */}
            <mesh position={[ringX, ringTopY, mountZ]}>
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial
                    color="#3a3d40"
                    metalness={0.8}
                    roughness={0.35}
                />
            </mesh>

            {/* Кольцо */}
            <mesh position={[ringX, ringY, ringZ]}>
                <torusGeometry args={[0.12, 0.018, 12, 32]} />
                <meshStandardMaterial
                    color="#4b4f52"
                    metalness={0.85}
                    roughness={0.35}
                />
            </mesh>
        </group>
    );
};