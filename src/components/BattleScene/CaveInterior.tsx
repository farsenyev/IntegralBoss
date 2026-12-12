
import { useEffect, useMemo } from 'react';
import {
    BufferGeometry,
    DoubleSide,
    Float32BufferAttribute,
    Shape,
    ShapeGeometry,
} from 'three';

const FLOOR_Y = -1.99;

const HALF_WIDTH = 6.5;
const WALL_HEIGHT = 3.4;
const CEILING_RISE = 2.5;

const FRONT_Z = 10;
const BACK_Z = -6;

const ARCH_SEGMENTS = 24;
const DEPTH_SEGMENTS = 14;

// Координаты неровного каменного свода

const getArchPoint = (depth: number, segment: number) => {
    const t = segment / ARCH_SEGMENTS;

    let x: number;
    let y: number;

    if (t <= 0.25) {
        // Правая стена
        const progress = t / 0.25;

        x = HALF_WIDTH;
        y = FLOOR_Y + progress * WALL_HEIGHT;
    } else if (t <= 0.75) {
        // Неровный свод потолка
        const progress = (t - 0.25) / 0.5;
        const angle = progress * Math.PI;

        x = HALF_WIDTH * Math.cos(angle);
        y =
            FLOOR_Y +
            WALL_HEIGHT +
            CEILING_RISE * Math.sin(angle);
    } else {
        // Левая стена
        const progress = (t - 0.75) / 0.25;

        x = -HALF_WIDTH;
        y = FLOOR_Y + (1 - progress) * WALL_HEIGHT;
    }

    // Каменная неровность поверхности
    const variation =
        Math.sin(depth * 1.8 + segment * 1.7) * 0.18 +
        Math.cos(depth * 0.9 - segment * 2.7) * 0.1;

    if (segment !== 0 && segment !== ARCH_SEGMENTS) {
        x += Math.sign(x || 1) * variation;

        if (t > 0.25 && t < 0.75) {
            y += variation * 0.5;
        }
    }

    return { x, y };
};

const createCaveWalls = () => {
    const vertices: number[] = [];
    const indices: number[] = [];

    for (let depth = 0; depth <= DEPTH_SEGMENTS; depth++) {
        const z =
            FRONT_Z +
            (BACK_Z - FRONT_Z) * (depth / DEPTH_SEGMENTS);

        for (let segment = 0; segment <= ARCH_SEGMENTS; segment++) {
            const { x, y } = getArchPoint(depth, segment);

            vertices.push(x, y, z);
        }
    }

    const rowLength = ARCH_SEGMENTS + 1;

    for (let depth = 0; depth < DEPTH_SEGMENTS; depth++) {
        for (let segment = 0; segment < ARCH_SEGMENTS; segment++) {
            const a = depth * rowLength + segment;
            const b = (depth + 1) * rowLength + segment;

            indices.push(
                a, b, a + 1,
                b, b + 1, a + 1
            );
        }
    }

    const indexed = new BufferGeometry();

    indexed.setAttribute(
        'position',
        new Float32BufferAttribute(vertices, 3)
    );

    indexed.setIndex(indices);

    // Каждая грань получает собственную нормаль.
    // Это создаёт характерные каменные плоскости.
    const geometry = indexed.toNonIndexed();
    geometry.computeVertexNormals();

    indexed.dispose();

    return geometry;
};

const createBackWall = () => {
    const shape = new Shape();

    shape.moveTo(-HALF_WIDTH, FLOOR_Y);
    shape.lineTo(HALF_WIDTH, FLOOR_Y);

    for (let segment = 0; segment <= ARCH_SEGMENTS; segment++) {
        const { x, y } = getArchPoint(
            DEPTH_SEGMENTS,
            segment
        );

        shape.lineTo(x, y);
    }

    shape.closePath();

    return new ShapeGeometry(shape);
};

export const CaveInterior = () => {
    const wallsGeometry = useMemo(createCaveWalls, []);
    const backGeometry = useMemo(createBackWall, []);

    useEffect(() => {
        return () => {
            wallsGeometry.dispose();
            backGeometry.dispose();
        };
    }, [wallsGeometry, backGeometry]);

    return (
        <group>
            {/* Боковые стены и потолок */}
            <mesh geometry={wallsGeometry} receiveShadow>
                <meshStandardMaterial
                    color="#3a454b"
                    roughness={1}
                    flatShading
                    side={DoubleSide}
                />
            </mesh>

            {/* Задняя стена */}
            <mesh
                geometry={backGeometry}
                position={[0, 0, BACK_Z - 0.05]}
                receiveShadow
            >
                <meshStandardMaterial
                    color="#29343b"
                    roughness={1}
                    side={DoubleSide}
                />
            </mesh>

            {/* Мягкий свет внутри пещеры */}
            <pointLight
                position={[0, 3, -2]}
                intensity={16}
                distance={14}
                color="#b4c9d2"
            />
        </group>
    );
};
