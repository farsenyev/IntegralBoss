
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferAttribute, CanvasTexture } from 'three';

const SNOW_COUNT = 500;
const FALL_SPEED = 0.65;

const MIN_Y = -2;
const MAX_Y = 7;

const createSnowTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext('2d')!;

    const gradient = ctx.createRadialGradient(
        32, 32, 0,
        32, 32, 32
    );

    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.5, 'rgba(235,245,255,0.8)');
    gradient.addColorStop(1, 'rgba(235,245,255,0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    return new CanvasTexture(canvas);
};

// Одна текстура для всех снежинок
const snowTexture = createSnowTexture();

export const FallingSnow = () => {
    const attributeRef = useRef<BufferAttribute>(null);

    const positions = useMemo(() => {
        const array = new Float32Array(SNOW_COUNT * 3);

        for (let i = 0; i < SNOW_COUNT; i++) {
            const index = i * 3;

            array[index] = (Math.random() - 0.5) * 14;
            array[index + 1] = MIN_Y + Math.random() * (MAX_Y - MIN_Y);
            array[index + 2] = (Math.random() - 0.5) * 10;
        }

        return array;
    }, []);

    useFrame(({ clock }, delta) => {
        const attribute = attributeRef.current;
        if (!attribute) return;

        const array = attribute.array as Float32Array;
        const step = Math.min(delta, 0.05);

        for (let i = 0; i < SNOW_COUNT; i++) {
            const index = i * 3;

            // Падение вниз
            array[index + 1] -= FALL_SPEED * step;

            // Небольшое движение по ветру
            array[index] +=
                Math.sin(clock.elapsedTime + i) * 0.08 * step;

            // Возвращаем снежинку наверх
            if (array[index + 1] < MIN_Y) {
                array[index + 1] = MAX_Y;
                array[index] = (Math.random() - 0.5) * 14;
            }
        }

        attribute.needsUpdate = true;
    });

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    ref={attributeRef}
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>

            <pointsMaterial
                map={snowTexture}
                color="#ffffff"
                size={0.075}
                sizeAttenuation
                transparent
                opacity={0.85}
                alphaTest={0.01}
                depthWrite={false}
            />
        </points>
    );
};
