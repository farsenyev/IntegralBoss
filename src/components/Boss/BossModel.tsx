
import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Mesh } from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

import { BossCelebrate } from './BossCelebrate';

interface IBossModelProps {
    animation?: 'idle' | 'celebrate';
}

export const BossModel = ({
                              animation = 'idle',
                          }: IBossModelProps) => {
    const { scene } = useGLTF('/models/boss.glb');

    const model = useMemo(
        () => SkeletonUtils.clone(scene),
        [scene]
    );

    useEffect(() => {
        model.traverse((object) => {
            if (object instanceof Mesh) {
                object.castShadow = true;
                object.receiveShadow = true;
            }
        });
    }, [model]);

    return (
        <>
            <primitive object={model} />

            {animation === 'celebrate' && (
                <BossCelebrate model={model} />
            )}
        </>
    );
};

useGLTF.preload('/models/boss.glb');
