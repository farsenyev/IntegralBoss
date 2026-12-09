
import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3, CatmullRomCurve3 } from 'three';

interface ICameraFlyThroughProps {
    active: boolean;
    onFadeStart: () => void;
    onComplete: () => void;
}

const DURATION = 5;

const END_POSITION = new Vector3(0, 0.7, -2);
const END_TARGET = new Vector3(0, 0.8, -5);

export const CameraFlyThrough = ({active, onFadeStart, onComplete}: ICameraFlyThroughProps) => {
    const camera = useThree((state) => state.camera);
    const pathRef = useRef<CatmullRomCurve3 | null>(null);
    const fadeStartedRef = useRef(false);

    const started = useRef(false);
    const completed = useRef(false);
    const elapsed = useRef(0);

    const startPosition = useRef(new Vector3());
    const startTarget = useRef(new Vector3());
    const currentTarget = useRef(new Vector3());

    useFrame((_, delta) => {
        if (!active || completed.current) return;

        // Запоминаем положение и направление камеры
        if (!started.current) {
            started.current = true;

            startPosition.current.copy(camera.position);

            const direction = new Vector3();
            camera.getWorldDirection(direction);

            startTarget.current
                .copy(camera.position)
                .addScaledVector(direction, 5);
        }

        pathRef.current = new CatmullRomCurve3(
            [
                startPosition.current.clone(),

                // Сначала заметно уходим влево
                new Vector3(-0.1, 1.05, 2.8),

                // Плавно поворачиваем к воротам
                new Vector3(0, 0.9, 1.4),

                // Проходим через центр открытых ворот
                new Vector3(0, 0.85, 0.4),

                // Оказываемся внутри пещеры
                END_POSITION.clone(),
            ],
            false,
            'catmullrom',
            0.5
        );

        elapsed.current += delta;

        const progress = MathUtils.clamp(
            elapsed.current / DURATION,
            0,
            1
        );

        if (progress >= 0.33 && !fadeStartedRef.current) {
            fadeStartedRef.current = true;
            onFadeStart();
        }

        const t = MathUtils.smoothstep(progress, 0, 1);

        // Перемещаем камеру
        pathRef.current?.getPointAt(t, camera.position);

        // Плавно изменяем направление взгляда
        currentTarget.current.lerpVectors(
            startTarget.current,
            END_TARGET,
            t
        );

        camera.lookAt(currentTarget.current);

        if (progress >= 1) {
            completed.current = true;
            onComplete();
        }
    });

    return null;
};
