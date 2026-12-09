
import { Shape } from 'three';
import {
    ARCH_CENTER_Y,
    ARCH_OUTER_RADIUS,
} from './gateGeometry';

const SEGMENTS = 64;

const START_ANGLE = Math.PI / 5;
const END_ANGLE = (Math.PI * 4) / 5;

const getPoint = (angle: number, radius: number) => ({
    x: Math.cos(angle) * radius,
    y: ARCH_CENTER_Y + Math.sin(angle) * radius,
});

const createSnowShape = () => {
    const shape = new Shape();

    // Внешний, слегка неровный край снега
    for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS;
        const angle =
            START_ANGLE + (END_ANGLE - START_ANGLE) * t;

        const fade = Math.pow(Math.sin(Math.PI * t), 0.7);

        const radius =
            ARCH_OUTER_RADIUS - 0.06 +
            fade * (0.11 + 0.018 * Math.sin(angle * 15));

        const { x, y } = getPoint(angle, radius);

        if (i === 0) {
            shape.moveTo(x, y);
        } else {
            shape.lineTo(x, y);
        }
    }

    // Внутренний край с небольшими неровностями
    for (let i = SEGMENTS; i >= 0; i--) {
        const t = i / SEGMENTS;
        const angle =
            START_ANGLE + (END_ANGLE - START_ANGLE) * t;

        const fade = Math.pow(Math.sin(Math.PI * t), 0.7);

        const radius =
            ARCH_OUTER_RADIUS - 0.06 -
            fade * (0.027 - 0.012 * Math.sin(angle * 11));

        const { x, y } = getPoint(angle, radius);

        shape.lineTo(x, y);
    }

    shape.closePath();

    return shape;
};

const snowShape = createSnowShape();

export const GateSnow = () => {
    return (
        <mesh position={[0, 0, 0.44]}>
            <extrudeGeometry
                args={[
                    snowShape,
                    {
                        depth: 0.11,
                        bevelEnabled: true,
                        bevelThickness: 0.015,
                        bevelSize: 0.015,
                        bevelSegments: 3,
                        curveSegments: 32,
                    },
                ]}
            />

            <meshStandardMaterial
                color="#edf5fa"
                roughness={0.95}
                metalness={0}
            />
        </mesh>
    );
};
