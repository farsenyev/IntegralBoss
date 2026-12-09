
import { Shape } from 'three';
import {
    ARCH_CENTER_Y,
    ARCH_INNER_RADIUS,
    ARCH_OUTER_RADIUS,
} from './gateGeometry';
import { StoneBlocks } from './StoneBlocks';

const archShape = new Shape();
const bottomY = -1.9;

// Внешняя граница арки
archShape.moveTo(-ARCH_OUTER_RADIUS, bottomY);
archShape.lineTo(-ARCH_OUTER_RADIUS, ARCH_CENTER_Y);

archShape.absarc(
    0,
    ARCH_CENTER_Y,
    ARCH_OUTER_RADIUS,
    Math.PI,
    0,
    true
);

archShape.lineTo(ARCH_OUTER_RADIUS, bottomY);

// Внутренняя граница арки
archShape.lineTo(ARCH_INNER_RADIUS, bottomY);
archShape.lineTo(ARCH_INNER_RADIUS, ARCH_CENTER_Y);

archShape.absarc(
    0,
    ARCH_CENTER_Y,
    ARCH_INNER_RADIUS,
    0,
    Math.PI,
    false
);

archShape.lineTo(-ARCH_INNER_RADIUS, bottomY);
archShape.closePath();

export const StoneArch = () => {
    return (
        <group>
            <mesh position={[0, 0, -0.35]}>
                <extrudeGeometry
                    args={[
                        archShape,
                        {
                            depth: 0.7,
                            bevelEnabled: false,
                            curveSegments: 48,
                        },
                    ]}
                />

                <meshStandardMaterial
                    color="#454d52"
                    roughness={0.95}
                />
            </mesh>

            <StoneBlocks />
        </group>
    );
};
