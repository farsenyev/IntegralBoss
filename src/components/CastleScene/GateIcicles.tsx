
import {
    ARCH_CENTER_Y,
    ARCH_OUTER_RADIUS,
} from './gateGeometry';

const ICICLES = [
    { angle: 52, length: 0.18, radius: 0.025 },
    { angle: 65, length: 0.3, radius: 0.035 },
    { angle: 78, length: 0.16, radius: 0.022 },
    { angle: 90, length: 0.36, radius: 0.04 },
    { angle: 104, length: 0.22, radius: 0.028 },
    { angle: 117, length: 0.29, radius: 0.034 },
    { angle: 130, length: 0.17, radius: 0.025 },
];

export const GateIcicles = () => {
    return (
        <group>
            {ICICLES.map(({ angle, length, radius }) => {
                const radians = (angle * Math.PI) / 180;
                const arcRadius = ARCH_OUTER_RADIUS - 0.08;

                const x = Math.cos(radians) * arcRadius;

                const y =
                    ARCH_CENTER_Y +
                    Math.sin(radians) * arcRadius -
                    length / 2;

                return (
                    <mesh
                        key={angle}
                        position={[x, y, 0.57]}
                        rotation={[0, 0, Math.PI]}
                    >
                        <coneGeometry args={[radius, length, 12]} />

                        <meshStandardMaterial
                            color="#c9e8f5"
                            transparent
                            opacity={0.88}
                            roughness={0.2}
                            metalness={0}
                            depthWrite={false}
                        />
                    </mesh>
                );
            })}
        </group>
    );
};
