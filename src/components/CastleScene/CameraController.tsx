
import { OrbitControls } from '@react-three/drei';

import {useRef} from "react";
import {CAMERA_CONFIG} from "./cameraConfig.ts";

interface ICameraControllerProps {
    enabled?: boolean;
}

export const CameraController = ({enabled = true}: ICameraControllerProps) => {

    const controlRef = useRef<React.ComponentRef<typeof OrbitControls>>(null)


    return (
        <OrbitControls
            ref={controlRef}
            target={[...CAMERA_CONFIG.target]}
            enabled={enabled}
            enableDamping={false}
            enablePan={true}
        />
    );
};
