import {GateLeaf} from "./GateLeaf.tsx";
import {StoneArch} from "./StoneArch.tsx";
import {LEAF_WIDTH} from "./gateGeometry.ts";

export const CastleGate = () => {
    // const leftAngle = 0 /*-Math.PI / 4;*/
    const rightAngle = 0 /*Math.PI / 4;*/
    const leftAngle = -Math.PI / 4;
    // const rightAngle = Math.PI / 4;
    return (
        <group>
            <group position={[0,0,0.2]}>
                {/* Левая створка */}
                <group
                    position={[-LEAF_WIDTH, 0, 0]}
                    rotation={[0, leftAngle, 0]}
                >
                    <group position={[LEAF_WIDTH / 2, 0, 0]}>
                        <GateLeaf side={'left'}/>
                    </group>
                </group>

                {/* Правая створка */}
                <group
                    position={[LEAF_WIDTH, 0, 0]}
                    rotation={[0, rightAngle, 0]}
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