
import { useMemo } from 'react';
import { GateHardware } from './GateHardware';
import {
    createDoorShape,
    createPlankShape,
    LEAF_DEPTH,
    LEAF_WIDTH,
    type GateSide,
} from './gateGeometry';

const PLANK_COUNT = 5;
const PLANK_GAP = 0.012;
const EDGE_MARGIN = 0.012;

const PLANK_WIDTH =
    (LEAF_WIDTH - EDGE_MARGIN * 2 - PLANK_GAP * (PLANK_COUNT - 1)) /
    PLANK_COUNT;

const METAL_BAR_POSITIONS = [-1.05, 0.75];
const METAL_BAR_WIDTH = LEAF_WIDTH - 0.12;
const RIVET_X = LEAF_WIDTH / 2 - 0.16;

interface IGateLeafProps {
    side: GateSide;
}

export const GateLeaf = ({ side }: IGateLeafProps) => {
    const doorShape = useMemo(
        () => createDoorShape(side),
        [side]
    );

    const planks = useMemo(
        () =>
            Array.from({ length: PLANK_COUNT }, (_, index) => {
                const left =
                    -LEAF_WIDTH / 2 +
                    EDGE_MARGIN +
                    index * (PLANK_WIDTH + PLANK_GAP);

                return createPlankShape(side, left, left + PLANK_WIDTH);
            }),
        [side]
    );

    return (
        <group>
            {/* Арочная основа створки */}
            <mesh position={[0, 0, -LEAF_DEPTH / 2]}>
                <extrudeGeometry
                    args={[
                        doorShape,
                        {
                            depth: LEAF_DEPTH,
                            bevelEnabled: false,
                        },
                    ]}
                />
                <meshStandardMaterial
                    color="#382017"
                    roughness={0.9}
                />
            </mesh>

            {/* Деревянные доски */}
            {planks.map((plank, index) => (
                <mesh key={index} position={[0, 0, 0.102]}>
                    <extrudeGeometry
                        args={[
                            plank,
                            {
                                depth: 0.035,
                                bevelEnabled: false,
                            },
                        ]}
                    />
                    <meshStandardMaterial
                        color={index % 2 === 0 ? '#70432d' : '#593321'}
                        roughness={0.85}
                    />
                </mesh>
            ))}

            {/* Металлические полосы */}
            {METAL_BAR_POSITIONS.map((y) => (
                <group key={y}>
                    <mesh position={[0, y, 0.16]}>
                        <boxGeometry args={[METAL_BAR_WIDTH, 0.14, 0.06]} />
                        <meshStandardMaterial
                            color="#34383c"
                            metalness={0.7}
                            roughness={0.4}
                        />
                    </mesh>

                    {/* Заклёпки */}
                    {[-RIVET_X, RIVET_X].map((x) => (
                        <mesh key={x} position={[x, y, 0.195]}>
                            <sphereGeometry args={[0.035, 12, 12]} />
                            <meshStandardMaterial
                                color="#a28d63"
                                metalness={0.8}
                                roughness={0.3}
                            />
                        </mesh>
                    ))}
                </group>
            ))}

            <GateHardware side={side} />
        </group>
    );
};
