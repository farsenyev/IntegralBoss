import { Canvas } from '@react-three/fiber';

import {BossLivingRoom} from "./BossLivingRoom.tsx";
import {CaveInterior} from "./CaveInterior.tsx";
import {WoodenFloor} from "./WoodenFloor.tsx";
import {CaveLightingDecor} from "./CaveLightningDecor.tsx";
import {WoodenVaults} from "./WoodenVaults.tsx";
import {BossHit} from "../Boss/BossHit.tsx";
import {BossFall} from "../Boss/BossFall.tsx";

interface IBattleSceneProps {
  hitId?: number;
  hitDamage?: number;
  mode?: 'battle' | 'victory'
}

export const BattleScene = ({hitId, hitDamage, mode = 'battle'}: IBattleSceneProps) => {
  const isVictory = mode === 'victory';
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 2, 7],
        fov: 60,
      }}
      onCreated={({ camera }) => {
        camera.lookAt(0, isVictory ? -1.1 : 1.2, 0);
      }}
    >
      <color attach="background" args={['#080e16']} />
      <fog attach="fog" args={['#080e16', 12, 28]} />

      <ambientLight intensity={0.75} color="#a6c5e0" />

      <directionalLight
          position={[3, 6, 5]}
          intensity={2}
          color="#ffe4c2"
          castShadow
      />
      <directionalLight
          position={[-2, 3.5, 5]}
          color="#fff0d6"
          intensity={1.2}
      />

      <pointLight
          position={[-2, 2, 1]}
          intensity={7}
          distance={10}
          color="#4cff76"
      />

      <pointLight
          position={[3, 2, -2]}
          intensity={5}
          distance={9}
          color="#ffc58f"
      />

      {/* Стены ледяной пещеры */}
      <CaveInterior/>

      {/* Пол */}
      <WoodenFloor/>

      {/* Магический круг под боссом */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.92, 0]}
      >
        <torusGeometry args={[2.1, 0.035, 12, 80]} />
        <meshStandardMaterial
          color="#4cff76"
          emissive="#2ec855"
          emissiveIntensity={2}
        />
      </mesh>

      <CaveLightingDecor/>

      <WoodenVaults/>

      <BossLivingRoom/>

      <group position={[0, -1.92, 0]}>
        {isVictory ? (
            <BossFall />
        ) : (
            <BossHit
                hitId={hitId}
                damage={hitDamage}
            />
        )}
      </group>
    </Canvas>
  );
};
