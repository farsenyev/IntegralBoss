
import { Shape } from 'three';

export type GateSide = 'left' | 'right';

export const ARCH_CENTER_Y = 1.25;
export const ARCH_INNER_RADIUS = 1.3;
export const ARCH_OUTER_RADIUS = 1.85;

export const LEAF_WIDTH = 1.24;
export const LEAF_BOTTOM_Y = -1.5;
export const LEAF_DEPTH = 0.2;

const DOOR_GAP = 0.06;
const SEGMENTS = 32;

// Переводим локальную координату створки
// в координату всего портала
export const getGlobalX = (side: GateSide, x: number) => {
    return x + (side === 'left' ? -LEAF_WIDTH / 2 : LEAF_WIDTH / 2);
};

// Высота арки в определённой точке
export const getDoorTopY = (side: GateSide, x: number) => {
    const globalX = getGlobalX(side, x);

    return (
        ARCH_CENTER_Y +
        Math.sqrt(ARCH_INNER_RADIUS ** 2 - globalX ** 2) -
        DOOR_GAP
    );
};

// Геометрия створки
export const createDoorShape = (side: GateSide) => {
    const shape = new Shape();
    const halfWidth = LEAF_WIDTH / 2;

    shape.moveTo(-halfWidth, LEAF_BOTTOM_Y);
    shape.lineTo(halfWidth, LEAF_BOTTOM_Y);

    for (let i = SEGMENTS; i >= 0; i--) {
        const x = -halfWidth + (i / SEGMENTS) * LEAF_WIDTH;

        shape.lineTo(x, getDoorTopY(side, x));
    }

    shape.closePath();

    return shape;
};

// Геометрия одной деревянной доски
export const createPlankShape = (
    side: GateSide,
    left: number,
    right: number
) => {
    const shape = new Shape();
    const bottom = LEAF_BOTTOM_Y + 0.03;
    const topGap = 0.025;

    shape.moveTo(left, bottom);
    shape.lineTo(right, bottom);

    for (let i = 8; i >= 0; i--) {
        const x = left + ((right - left) * i) / 8;

        shape.lineTo(x, getDoorTopY(side, x) - topGap);
    }

    shape.closePath();

    return shape;
};
