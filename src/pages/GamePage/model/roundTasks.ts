export const VARIANTS = [
    'А', 'Б', 'В', 'Г', 'Д', 'Е',
] as const;

interface IRoundTasks {
    title: string;
    topic: string;
    minutes: number;
    instruction: string;
    tasks: string[];
}

export const ROUND_TASKS: Record<number, IRoundTasks> = {
    1: {
        title: 'Первый удар',
        topic: 'Табличные интегралы',
        minutes: 5,
        instruction: 'Вычислите неопределённый интеграл.',
        tasks: [
            String.raw`\int (3x^2+2e^x-4)\,dx`,
            String.raw`\int (4x^3+2\cos x-3)\,dx`,
            String.raw`\int (6x^2-3\sin x+1)\,dx`,
            String.raw`\int (8x^3+e^x-5)\,dx`,
            String.raw`\int (5x^4+3\cos x-2)\,dx`,
            String.raw`\int (10x^4+4\sin x+3)\,dx`,
        ],
    },

    2: {
        title: 'Разрушение защиты',
        topic: 'Замена переменной',
        minutes: 8,
        instruction: 'Вычислите интеграл, указав замену переменной.',
        tasks: [
            String.raw`\int 2x\cos(x^2+1)\,dx`,
            String.raw`\int 4x\cos(2x^2+1)\,dx`,
            String.raw`\int 3x^2e^{x^3+1}\,dx`,
            String.raw`\int 6x^2e^{2x^3+1}\,dx`,
            String.raw`\int\frac{2x}{x^2+2}\,dx`,
            String.raw`\int\frac{4x}{2x^2+3}\,dx`,
        ],
    },

    3: {
        title: 'Контратака',
        topic: 'Интегрирование по частям',
        minutes: 9,
        instruction: 'Вычислите интеграл по частям. Укажите u и dv.',
        tasks: [
            String.raw`\int xe^x\,dx`,
            String.raw`\int xe^{2x}\,dx`,
            String.raw`\int x\sin x\,dx`,
            String.raw`\int x\sin(2x)\,dx`,
            String.raw`\int x\cos x\,dx`,
            String.raw`\int x\cos(2x)\,dx`,
        ],
    },

    4: {
        title: 'Магический барьер',
        topic: 'Специальная подстановка',
        minutes: 12,
        instruction: 'Вычислите интеграл, применив подстановку, устраняющую радикал.',
        tasks: [
            String.raw`\int\frac{dx}{1+\sqrt{x}}`,
            String.raw`\int\frac{dx}{2+\sqrt{x}}`,
            String.raw`\int\frac{dx}{1+\sqrt{2x+1}}`,
            String.raw`\int\frac{dx}{2+\sqrt{2x+1}}`,
            String.raw`\int\frac{dx}{1+\sqrt{3x+1}}`,
            String.raw`\int\frac{dx}{2+\sqrt{3x+1}}`,
        ],
    },

    5: {
        title: 'Испытание временем',
        topic: 'Определённый интеграл',
        minutes: 10,
        instruction: 'Вычислите определённый интеграл. Покажите основные шаги.',
        tasks: [
            String.raw`\int_0^1 2x(x^2+1)\,dx`,
            String.raw`\int_0^1 3x^2(x^3+1)\,dx`,
            String.raw`\int_0^1 2x(x^2+1)^2\,dx`,
            String.raw`\int_0^1 3x^2(x^3+1)^2\,dx`,
            String.raw`\int_0^1\frac{2x}{x^2+1}\,dx`,
            String.raw`\int_0^1\frac{3x^2}{x^3+1}\,dx`,
        ],
    },

    6: {
        title: 'Финальная битва',
        topic: 'Площадь между кривыми',
        minutes: 12,
        instruction: 'Найдите точки пересечения и площадь фигуры, ограниченной кривыми.',
        tasks: [
            String.raw`y=x^2,\quad y=2x`,
            String.raw`y=x^2,\quad y=3x`,
            String.raw`y=x^2,\quad y=x+2`,
            String.raw`y=x^2,\quad y=2x+3`,
            String.raw`y=x^2,\quad y=2-x^2`,
            String.raw`y=x,\quad y=3x-x^2`,
        ],
    },
};
