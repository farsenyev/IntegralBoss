
const FLOOR_Y = -1.99;

const BOARD_WIDTH = 0.62;
const BOARD_LENGTH = 2.3;
const BOARD_GAP = 0.025;
const BOARD_COUNT = 21;

const BACK_Z = -5.8;
const FRONT_Z = 9;

const WOOD_COLORS = [
    '#795039',
    '#875a3e',
    '#946548',
    '#754a32',
    '#82543a',
    '#9a6b4b',
];

interface IBoard {
    x: number;
    z: number;
    length: number;
    color: string;
}

const boards: IBoard[] = [];

for (let column = 0; column < BOARD_COUNT; column++) {
    const x =
        (column - (BOARD_COUNT - 1) / 2) *
        (BOARD_WIDTH + BOARD_GAP);

    // Смещаем стыки соседних рядов
    const offset = column % 2 === 0 ? 0 : BOARD_LENGTH / 2;

    let z = BACK_Z;
    let index = 0;

    while (z < FRONT_Z) {
        const length = Math.min(
            index === 0 && offset > 0
                ? offset
                : BOARD_LENGTH,
            FRONT_Z - z
        );

        boards.push({
            x,
            z: z + length / 2,
            length,
            color: WOOD_COLORS[
            (column * 3 + index * 5) % WOOD_COLORS.length
                ],
        });

        z += length;
        index++;
    }
}

export const WoodenFloor = () => (
    <group>
        {/* Естественный каменный пол пещеры */}
        <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, FLOOR_Y, 0]}
            receiveShadow
        >
            <circleGeometry args={[20, 64]} />
            <meshStandardMaterial
                color="#59616a"
                roughness={1}
            />
        </mesh>

        {/* Тёмное основание между досками */}
        <mesh
            position={[0, FLOOR_Y + 0.01, 0]}
            receiveShadow
        >
            <boxGeometry
                args={[
                    BOARD_COUNT * (BOARD_WIDTH + BOARD_GAP),
                    0.02,
                    FRONT_Z - BACK_Z,
                ]}
            />
            <meshStandardMaterial
                color="#30221b"
                roughness={1}
            />
        </mesh>

        {/* Деревянные доски */}
        {boards.map((board, index) => (
            <mesh
                key={index}
                position={[
                    board.x,
                    FLOOR_Y + 0.04,
                    board.z,
                ]}
                castShadow
                receiveShadow
            >
                <boxGeometry
                    args={[
                        BOARD_WIDTH - BOARD_GAP,
                        0.05,
                        board.length - BOARD_GAP,
                    ]}
                />

                <meshStandardMaterial
                    color={board.color}
                    roughness={0.88}
                />
            </mesh>
        ))}
    </group>
);
