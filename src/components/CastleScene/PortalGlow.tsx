
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

import {
    CanvasTexture,
    SRGBColorSpace,
    type MeshBasicMaterial,
    type PointLight,
} from 'three';

const createGlowTexture = () => {
    const canvas = document.createElement('canvas');

    canvas.width = 256;
    canvas.height = 256;

    const ctx = canvas.getContext('2d');

    if (!ctx) {
        throw new Error('Canvas 2D context is unavailable');
    }

    const gradient = ctx.createRadialGradient(
        128, 128, 0,
        128, 128, 128
    );

    gradient.addColorStop(0, 'rgba(130, 255, 90, 0.75)');
    gradient.addColorStop(0.35, 'rgba(60, 220, 65, 0.35)');
    gradient.addColorStop(0.7, 'rgba(20, 120, 40, 0.08)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;

    return texture;
};

export const PortalGlow = () => {
    const materialRef = useRef<MeshBasicMaterial>(null);
    const lightRef = useRef<PointLight>(null);

    const glowTexture = useMemo(createGlowTexture, []);

    useEffect(() => {
        return () => glowTexture.dispose();
    }, [glowTexture]);

    useFrame(({ clock }) => {
        const pulse = Math.sin(clock.elapsedTime * 1.5);

        if (materialRef.current) {
            materialRef.current.opacity = 0.7 + pulse * 0.12;
        }

        if (lightRef.current) {
            lightRef.current.intensity = 20 + pulse * 5;
        }
    });

    return (
        <group>
            {/* Мягкое свечение в глубине ворот */}
            <mesh position={[0, 0.9, -0.85]}>
                <planeGeometry args={[2.4, 3]} />

                <meshBasicMaterial
                    ref={materialRef}
                    map={glowTexture}
                    transparent
                    opacity={0.7}
                    depthWrite={false}
                    toneMapped={false}
                />
            </mesh>

            {/* Зелёный источник света */}
            <pointLight
                ref={lightRef}
                position={[0, 1.2, -1.2]}
                color="#62ff57"
                intensity={20}
                distance={5}
                decay={2}
            />
        </group>
    );
};
