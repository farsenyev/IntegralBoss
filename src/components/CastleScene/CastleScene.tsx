import {Canvas} from "@react-three/fiber";
import { OrbitControls } from '@react-three/drei';
import {CastleGate} from "./CastleGate.tsx";



export const CastleScene = () => {
    return (
        <Canvas camera={{position: [3, 2, 7], fov: 80,}}>
            <OrbitControls target={[0, 0.5, 0]} enableDamping/>
            <color attach={"background"} args={['#101923']}/>

            <ambientLight intensity={0.8}/>

            <directionalLight position={[3, 5, 5]} intensity={2}/>

            <CastleGate/>
        </Canvas>
    );
}