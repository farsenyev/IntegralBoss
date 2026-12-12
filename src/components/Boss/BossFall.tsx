
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';

import { BossModel } from './BossModel';

const FALL_DURATION = 1.8;

const smoothstep = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
};

export const BossFall = () => {
    const groupRef = useRef<Group>(null);
    const elapsedRef = useRef(0);

    useFrame((_, delta) => {
        const group = groupRef.current;
        if (!group) return;

        elapsedRef.current = Math.min(
            elapsedRef.current + delta,
            FALL_DURATION
        );

        const time = elapsedRef.current;

        // Первые 0.25 секунды босс теряет равновесие.
        // Затем падает вперёд.
        const fall = smoothstep(
            (time - 0.25) / (FALL_DURATION - 0.25)
        );

        // Падаем лицом вниз.
        group.rotation.x = (Math.PI / 2) * fall;

        // Небольшая компенсация положения.
        group.position.x = 0;
        group.position.y = 0.8 * fall;
        group.position.z = -0.5 * fall;
    });

    return (
        <group ref={groupRef}>
            <BossModel animation="fall" />
        </group>
    );
};
