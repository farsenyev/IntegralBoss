
import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';

interface IBossIdleProps {
    children: ReactNode;
}

export const BossIdle = ({ children }: IBossIdleProps) => {
    const groupRef = useRef<Group>(null);

    useFrame(({ clock }) => {
        const group = groupRef.current;
        if (!group) return;

        const t = clock.getElapsedTime();
        const breathing = Math.sin(t * 1.8);
        const sway = Math.sin(t * 0.7);

        // Дыхание
        group.scale.y = 1 + breathing * 0.025;
        group.scale.x = 1 + breathing * 0.012;

        // Плавное покачивание
        group.rotation.z = sway * 0.035;
        group.rotation.y = Math.sin(t * 0.5) * 0.09;

        // Небольшое движение вверх-вниз
        group.position.y = breathing * 0.015;
    });

    return <group ref={groupRef}>{children}</group>;
};
