
import { Canvas } from '@react-three/fiber';
import { BossModel } from '../Boss/BossModel';

const ROCKS = [
    { position: [-5, 0, -6], scale: [3, 5, 2.5] },
    { position: [-2.5, 1, -8], scale: [3, 4, 2] },
    { position: [1, 1.5, -9], scale: [4, 5, 2] },
    { position: [4.5, 0, -7], scale: [3, 5, 2.5] },
] as const;

export const DefeatScene = () => {
    return (
        <Canvas
            shadows
            camera={{
                position: [0, 0, 8],
                fov: 42,
                near: 0.1,
                far: 100,
            }}
        >
            <color attach="background" args={['#080e16']} />
            <fog attach="fog" args={['#080e16', 10, 25]} />

            {/* Холодный свет пещеры */}
            <ambientLight intensity={0.8} color="#a6c5e0" />

            <directionalLight
                position={[3, 6, 5]}
                intensity={2.5}
                color="#dceeff"
                castShadow
            />

            {/* Зловещее зелёное свечение */}
            <pointLight
                position={[-2, 1.5, 1]}
                intensity={25}
                distance={8}
                color="#56ed78"
            />

            {/* Тёплая подсветка для контраста */}
            <pointLight
                position={[3, 0.5, -1]}
                intensity={15}
                distance={8}
                color="#e99852"
            />

            {/* Каменные стены */}
            {ROCKS.map((rock, index) => (
                <mesh
                    key={index}
                    position={[...rock.position]}
                    scale={[...rock.scale]}
                    castShadow
                    receiveShadow
                >
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial
                        color="#253444"
                        roughness={1}
                        flatShading
                    />
                </mesh>
            ))}

            {/* Ледяной пол */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -1.92, 0]}
                receiveShadow
            >
                <circleGeometry args={[15, 64]} />
                <meshStandardMaterial
                    color="#708e9a"
                    roughness={0.65}
                    metalness={0.15}
                />
            </mesh>

            {/* Повелитель интегралов */}
            <group position={[0, -1.92, 0]}>
                <BossModel animation={'celebrate'}/>
            </group>
        </Canvas>
    );
};
