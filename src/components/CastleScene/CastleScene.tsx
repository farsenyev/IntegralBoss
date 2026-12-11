import {Canvas} from "@react-three/fiber";
import {CastleGate} from "./CastleGate.tsx";
import {SceneLighting} from "./SceneLightning.tsx";
import {PortalGlow} from "./PortalGlow.tsx";
import {SnowGround} from "./ShowGround.tsx";
import {FallingSnow} from "./FallingShow.tsx";
import {DeadTree} from "./DeadTrees.tsx";
import {CaveEntrance} from "./CaveEntrance.tsx";
import {CameraController} from "./CameraController.tsx";
import {CAMERA_CONFIG} from "./cameraConfig.ts";
import {CameraFlyThrough} from "./CameraFlyThrough.tsx";

export type IntroPhase = 'idle' | 'opening' | 'flying' | 'fading';

interface ICastleSceneProps {
    phase: IntroPhase;
    onGateOpened: () => void;
    onFlightComplete: () => void;
    onFadeStart: () => void;
}

export const CastleScene = ({phase, onGateOpened, onFlightComplete, onFadeStart}: ICastleSceneProps) => {
    return (
        <Canvas camera={{  position: [...CAMERA_CONFIG.position], fov: CAMERA_CONFIG.fov }}>
            <CameraController />

            <CameraFlyThrough
                active={phase === 'flying'}
                onComplete={onFlightComplete}
                onFadeStart={onFadeStart}
            />

            <color attach="background" args={['#101923']} />
            <fog attach="fog" args={['#101923', 12, 35]} />

            <SceneLighting/>

            <PortalGlow/>

            <directionalLight position={[3, 5, 5]} intensity={2}/>

            <CastleGate isOpening={phase !== 'idle'} onOpened={onGateOpened} />

            <SnowGround/>

            <FallingSnow/>

            <CaveEntrance/>

            {/* Дерево слева */}
            <group
                position={[-3.2, -1.92, 2]}
                scale={1.15}
                rotation={[0, 0.3, 0]}
            >
                <DeadTree />
            </group>

            {/* Дерево справа */}
            <group
                position={[2.3, -1.92, 1.1]}
                scale={0.9}
                rotation={[0, 3.5, 0]}
            >
                <DeadTree />
            </group>

        </Canvas>
    );
}