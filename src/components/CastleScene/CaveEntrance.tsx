import {SnowyRock} from "./SnowyRock.tsx";

type Rock = {
    position: [number, number, number];
    scale: [number, number, number];
    color: string;
};

const ROCKS: Rock[] = [
    // Левая стена
    {
        position: [-3.3, -0.5, -1],
        scale: [1.8, 2.4, 1.4],
        color: '#343c44',
    },
    {
        position: [-3.1, 1.8, -0.8],
        scale: [1.6, 1.8, 1.3],
        color: '#414952',
    },

    // Правая стена
    {
        position: [3.3, -0.5, -1],
        scale: [1.8, 2.4, 1.4],
        color: '#343c44',
    },
    {
        position: [3.1, 1.8, -0.9],
        scale: [1.6, 1.8, 1.3],
        color: '#414952',
    },

    // Скальный навес
    {
        position: [-2.1, 3.4, -0.9],
        scale: [1.7, 1.2, 1.4],
        color: '#39424b',
    },
    {
        position: [2.1, 3.5, -1],
        scale: [1.7, 1.2, 1.4],
        color: '#39424b',
    },
    {
        position: [0, 4, -0.5],
        scale: [2.6, 1.1, 1.5],
        color: '#303941',
    },
];

export const CaveEntrance = () => {
    return (
        <group>
            {ROCKS.map((rock, index) => (
                <SnowyRock key={index} {...rock} />
            ))}
        </group>
    );
};
