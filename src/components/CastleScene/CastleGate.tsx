import {GateLeaf} from "./GateLeaf.tsx";
import {StoneArch} from "./StoneArch.tsx";
import {LEAF_WIDTH} from "./gateGeometry.ts";
import {useRef} from "react";
import {Group, MathUtils} from "three";
import {useFrame} from "@react-three/fiber";

interface ICastleSceneProps {
    isOpening: boolean;
    onOpened: () => void;
}

const OPEN_ANGLE = Math.PI / 2.5;
const ANIMATION_SPEED = 2.5;

export const CastleGate = ({  isOpening, onOpened,}: ICastleSceneProps) => {
    const leftDoorRef = useRef<Group>(null);
    const rightDoorRef = useRef<Group>(null);

    const completedRef = useRef(false);

    useFrame((_, delta) => {
        if (!isOpening) return;

        const leftDoor = leftDoorRef.current;
        const rightDoor = rightDoorRef.current;

        if (!leftDoor || !rightDoor) return;

        leftDoor.rotation.y = MathUtils.damp(
            leftDoor.rotation.y,
            -OPEN_ANGLE,
            ANIMATION_SPEED,
            delta
        );

        rightDoor.rotation.y = MathUtils.damp(
            rightDoor.rotation.y,
            OPEN_ANGLE,
            ANIMATION_SPEED,
            delta
        );

        const leftFinished =
            Math.abs(leftDoor.rotation.y + OPEN_ANGLE) < 0.02;

        const rightFinished =
            Math.abs(rightDoor.rotation.y - OPEN_ANGLE) < 0.02;

        if (
            leftFinished &&
            rightFinished &&
            !completedRef.current
        ) {
            completedRef.current = true;
            onOpened();
        }
    });
    return (
        <group>
            <group position={[0,0,0.2]}>
                {/* Левая створка */}
                <group
                    position={[-LEAF_WIDTH, 0, 0]}
                    ref={leftDoorRef}
                >
                    <group position={[LEAF_WIDTH / 2, 0, 0]}>
                        <GateLeaf side={'left'}/>
                    </group>
                </group>

                {/* Правая створка */}
                <group
                    position={[LEAF_WIDTH, 0, 0]}
                    ref={rightDoorRef}
                >
                    <group position={[-LEAF_WIDTH / 2, 0, 0]}>
                        <GateLeaf side={'right'}/>
                    </group>
                </group>
            </group>

            <StoneArch/>
        </group>
    )
}