
import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, PointLight } from 'three';

import { BossIdle } from './BossIdle';
import { BossModel } from './BossModel';

interface IBossHitProps {
    hitId?: number;
    damage?: number;
}

const HIT_DURATION = 0.65;

export const BossHit = ({
                            hitId = 0,
                            damage = 0,
                        }: IBossHitProps) => {
    const groupRef = useRef<Group>(null);
    const lightRef = useRef<PointLight>(null);

    const elapsedRef = useRef(HIT_DURATION);
    const previousHitId = useRef(hitId);

    useEffect(() => {
        const isNewHit = hitId > previousHitId.current;

        previousHitId.current = hitId;

        if (isNewHit && damage > 0) {
            elapsedRef.current = 0;
        }
    }, [hitId, damage]);

    useFrame((_, delta) => {
        const group = groupRef.current;
        const light = lightRef.current;

        if (!group || !light) return;

        if (elapsedRef.current >= HIT_DURATION) {
            group.position.set(0, 0, 0);
            group.rotation.set(0, 0, 0);
            light.intensity = 0;
            return;
        }

        elapsedRef.current = Math.min(
            elapsedRef.current + delta,
            HIT_DURATION
        );

        const t = elapsedRef.current / HIT_DURATION;

        const recoil = Math.sin(t * Math.PI);
        const fade = (1 - t) ** 2;

        // Резкое вздрагивание
        group.position.x =
            Math.sin(t * 45) * 0.08 * fade;

        // Отшатывание назад
        group.position.z = -0.18 * recoil;

        // Наклон корпуса
        group.rotation.x = -0.1 * recoil;

        group.rotation.z =
            Math.sin(t * 35) * 0.05 * fade;

        // Красная вспышка при ударе
        light.intensity = 100 * fade;
    });

    return (
        <group ref={groupRef}>
            <BossIdle>
                <BossModel animation="idle" />
            </BossIdle>

            <pointLight
                ref={lightRef}
                position={[0, 1.5, 1.2]}
                color="#ff395a"
                intensity={0}
                distance={4}
            />
        </group>
    );
};
