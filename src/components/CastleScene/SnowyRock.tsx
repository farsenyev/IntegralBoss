
import { useEffect, useMemo } from 'react';
import {
    Color,
    Float32BufferAttribute,
    IcosahedronGeometry,
} from 'three';

interface ISnowyRockProps {
    position: [number, number, number];
    scale: [number, number, number];
    color: string;
}

export const SnowyRock = ({
                              position,
                              scale,
                              color,
                          }: ISnowyRockProps) => {
    const geometry = useMemo(() => {
        const rock = new IcosahedronGeometry(1, 1);

        const vertices = rock.getAttribute('position');
        const normals = rock.getAttribute('normal');

        const colors: number[] = [];

        const rockColor = new Color(color);
        const snowColor = new Color('#dce9f1');

        // Каждые три вершины образуют треугольную грань
        for (let i = 0; i < vertices.count; i += 3) {
            const height =
                (vertices.getY(i) +
                    vertices.getY(i + 1) +
                    vertices.getY(i + 2)) / 3;

            const normalY = normals.getY(i);

            const isSnow = height > 0.25 && normalY > 0.3;

            const faceColor = isSnow ? snowColor : rockColor;

            for (let j = 0; j < 3; j++) {
                colors.push(
                    faceColor.r,
                    faceColor.g,
                    faceColor.b
                );
            }
        }

        rock.setAttribute(
            'color',
            new Float32BufferAttribute(colors, 3)
        );

        return rock;
    }, [color]);

    useEffect(() => {
        return () => geometry.dispose();
    }, [geometry]);

    return (
        <mesh position={position} scale={scale} geometry={geometry}>
            <meshStandardMaterial
                vertexColors
                roughness={1}
                flatShading
            />
        </mesh>
    );
};
