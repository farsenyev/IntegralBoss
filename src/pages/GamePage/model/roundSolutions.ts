
export interface IRoundSolution {
    steps: string[];
}

export interface IRoundSolutions {
    intro?: string;
    fivePoints: string;
    variants: IRoundSolution[];
}

export const ROUND_SOLUTIONS: Record<
    number,
    IRoundSolutions
> = {
    1: {
        fivePoints:
            'Верно интегрированы минимум два из трёх слагаемых, ' +
            'но одно интегрировано неверно.',
        variants: [
            {
                steps: [
                    String.raw`\int(3x^2+2e^x-4)\,dx=\boxed{x^3+2e^x-4x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`\int(4x^3+2\cos x-3)\,dx=\boxed{x^4+2\sin x-3x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`\int(6x^2-3\sin x+1)\,dx=\boxed{2x^3+3\cos x+x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`\int(8x^3+e^x-5)\,dx=\boxed{2x^4+e^x-5x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`\int(5x^4+3\cos x-2)\,dx=\boxed{x^5+3\sin x-2x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`\int(10x^4+4\sin x+3)\,dx=\boxed{2x^5-4\cos x+3x+C}`,
                ],
            },
        ],
    },

    2: {
        fivePoints:
            'Правильно выбраны замена t и дифференциал dt, ' +
            'но есть ошибка при интегрировании или обратной замене.',
        variants: [
            {
                steps: [
                    String.raw`t=x^2+1,\quad dt=2x\,dx`,
                    String.raw`\int\cos t\,dt=\boxed{\sin(x^2+1)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=2x^2+1,\quad dt=4x\,dx`,
                    String.raw`\int\cos t\,dt=\boxed{\sin(2x^2+1)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^3+1,\quad dt=3x^2\,dx`,
                    String.raw`\int e^t\,dt=\boxed{e^{x^3+1}+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=2x^3+1,\quad dt=6x^2\,dx`,
                    String.raw`\int e^t\,dt=\boxed{e^{2x^3+1}+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^2+2,\quad dt=2x\,dx`,
                    String.raw`\int\frac{dt}{t}=\boxed{\ln(x^2+2)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=2x^2+3,\quad dt=4x\,dx`,
                    String.raw`\int\frac{dt}{t}=\boxed{\ln(2x^2+3)+C}`,
                ],
            },
        ],
    },

    3: {
        intro: 'Используем формулу интегрирования по частям.',
        fivePoints:
            'Верно выбраны u и dv, найдены du и v, применена формула, ' +
            'но допущена ошибка в завершающем интеграле.',
        variants: [
            {
                steps: [
                    String.raw`u=x,\quad du=dx,\quad dv=e^x\,dx,\quad v=e^x`,
                    String.raw`\int xe^x\,dx=xe^x-\int e^x\,dx`,
                    String.raw`=\boxed{e^x(x-1)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`u=x,\quad du=dx,\quad dv=e^{2x}\,dx,\quad v=\frac12e^{2x}`,
                    String.raw`\int xe^{2x}\,dx=\frac{x}{2}e^{2x}-\frac12\int e^{2x}\,dx`,
                    String.raw`=\boxed{e^{2x}\left(\frac{x}{2}-\frac14\right)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`u=x,\quad dv=\sin x\,dx,\quad v=-\cos x`,
                    String.raw`\int x\sin x\,dx=-x\cos x+\int\cos x\,dx`,
                    String.raw`=\boxed{-x\cos x+\sin x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`u=x,\quad dv=\sin(2x)\,dx,\quad v=-\frac12\cos(2x)`,
                    String.raw`\int x\sin(2x)\,dx=-\frac{x}{2}\cos(2x)+\frac12\int\cos(2x)\,dx`,
                    String.raw`=\boxed{-\frac{x}{2}\cos(2x)+\frac14\sin(2x)+C}`,
                ],
            },
            {
                steps: [
                    String.raw`u=x,\quad dv=\cos x\,dx,\quad v=\sin x`,
                    String.raw`\int x\cos x\,dx=x\sin x-\int\sin x\,dx`,
                    String.raw`=\boxed{x\sin x+\cos x+C}`,
                ],
            },
            {
                steps: [
                    String.raw`u=x,\quad dv=\cos(2x)\,dx,\quad v=\frac12\sin(2x)`,
                    String.raw`\int x\cos(2x)\,dx=\frac{x}{2}\sin(2x)-\frac12\int\sin(2x)\,dx`,
                    String.raw`=\boxed{\frac{x}{2}\sin(2x)+\frac14\cos(2x)+C}`,
                ],
            },
        ],
    },

    4: {
        intro:
            'Специальная подстановка устраняет радикал.',
        fivePoints:
            'Верно выполнена специальная подстановка, включая dx, ' +
            'и получен рациональный интеграл, но далее допущена ошибка.',
        variants: [
            {
                steps: [
                    String.raw`t=\sqrt{x},\quad dx=2t\,dt`,
                    String.raw`\frac{2t}{1+t}=2-\frac2{1+t}`,
                    String.raw`\boxed{2\sqrt{x}-2\ln(1+\sqrt{x})+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=\sqrt{x},\quad dx=2t\,dt`,
                    String.raw`\frac{2t}{2+t}=2-\frac4{2+t}`,
                    String.raw`\boxed{2\sqrt{x}-4\ln(2+\sqrt{x})+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=\sqrt{2x+1},\quad dx=t\,dt`,
                    String.raw`\frac{t}{1+t}=1-\frac1{1+t}`,
                    String.raw`\boxed{\sqrt{2x+1}-\ln(1+\sqrt{2x+1})+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=\sqrt{2x+1},\quad dx=t\,dt`,
                    String.raw`\frac{t}{2+t}=1-\frac2{2+t}`,
                    String.raw`\boxed{\sqrt{2x+1}-2\ln(2+\sqrt{2x+1})+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=\sqrt{3x+1},\quad dx=\frac{2t}{3}\,dt`,
                    String.raw`\frac{2t/3}{1+t}=\frac23-\frac2{3(1+t)}`,
                    String.raw`\boxed{\frac23\sqrt{3x+1}-\frac23\ln(1+\sqrt{3x+1})+C}`,
                ],
            },
            {
                steps: [
                    String.raw`t=\sqrt{3x+1},\quad dx=\frac{2t}{3}\,dt`,
                    String.raw`\frac{2t/3}{2+t}=\frac23-\frac4{3(2+t)}`,
                    String.raw`\boxed{\frac23\sqrt{3x+1}-\frac43\ln(2+\sqrt{3x+1})+C}`,
                ],
            },
        ],
    },

    5: {
        intro:
            'При замене переменной новые пределы интегрирования: от 1 до 2.',
        fivePoints:
            'Верно выполнена замена и пересчитаны пределы, ' +
            'но допущена ошибка в вычислении определённого интеграла.',
        variants: [
            {
                steps: [
                    String.raw`t=x^2+1,\quad dt=2x\,dx`,
                    String.raw`\int_1^2 t\,dt=\left.\frac{t^2}{2}\right|_1^2`,
                    String.raw`=\boxed{\frac32}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^3+1,\quad dt=3x^2\,dx`,
                    String.raw`\int_1^2 t\,dt=\left.\frac{t^2}{2}\right|_1^2`,
                    String.raw`=\boxed{\frac32}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^2+1,\quad dt=2x\,dx`,
                    String.raw`\int_1^2 t^2\,dt=\left.\frac{t^3}{3}\right|_1^2`,
                    String.raw`=\boxed{\frac73}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^3+1,\quad dt=3x^2\,dx`,
                    String.raw`\int_1^2 t^2\,dt=\left.\frac{t^3}{3}\right|_1^2`,
                    String.raw`=\boxed{\frac73}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^2+1,\quad dt=2x\,dx`,
                    String.raw`\int_1^2\frac{dt}{t}=\left.\ln t\right|_1^2`,
                    String.raw`=\boxed{\ln2}`,
                ],
            },
            {
                steps: [
                    String.raw`t=x^3+1,\quad dt=3x^2\,dx`,
                    String.raw`\int_1^2\frac{dt}{t}=\left.\ln t\right|_1^2`,
                    String.raw`=\boxed{\ln2}`,
                ],
            },
        ],
    },

    6: {
        intro:
            'Находим пересечения, определяем верхнюю и нижнюю функции, вычисляем площадь.',
        fivePoints:
            'Правильно найдены точки пересечения и составлен интеграл ' +
            'площади, но при вычислении допущена ошибка.',
        variants: [
            {
                steps: [
                    String.raw`x^2=2x\quad\Rightarrow\quad x=0,\ 2`,
                    String.raw`S=\int_0^2(2x-x^2)\,dx`,
                    String.raw`=\left.\left(x^2-\frac{x^3}{3}\right)\right|_0^2=\boxed{\frac43}`,
                ],
            },
            {
                steps: [
                    String.raw`x^2=3x\quad\Rightarrow\quad x=0,\ 3`,
                    String.raw`S=\int_0^3(3x-x^2)\,dx`,
                    String.raw`=\left.\left(\frac{3x^2}{2}-\frac{x^3}{3}\right)\right|_0^3=\boxed{\frac92}`,
                ],
            },
            {
                steps: [
                    String.raw`x^2=x+2\quad\Rightarrow\quad x=-1,\ 2`,
                    String.raw`S=\int_{-1}^{2}(x+2-x^2)\,dx`,
                    String.raw`=\left.\left(\frac{x^2}{2}+2x-\frac{x^3}{3}\right)\right|_{-1}^{2}=\boxed{\frac92}`,
                ],
            },
            {
                steps: [
                    String.raw`x^2=2x+3\quad\Rightarrow\quad x=-1,\ 3`,
                    String.raw`S=\int_{-1}^{3}(2x+3-x^2)\,dx`,
                    String.raw`=\left.\left(x^2+3x-\frac{x^3}{3}\right)\right|_{-1}^{3}=\boxed{\frac{32}{3}}`,
                ],
            },
            {
                steps: [
                    String.raw`x^2=2-x^2\quad\Rightarrow\quad x=-1,\ 1`,
                    String.raw`S=\int_{-1}^{1}(2-2x^2)\,dx`,
                    String.raw`=\left.\left(2x-\frac{2x^3}{3}\right)\right|_{-1}^{1}=\boxed{\frac83}`,
                ],
            },
            {
                steps: [
                    String.raw`x=3x-x^2\quad\Rightarrow\quad x=0,\ 2`,
                    String.raw`S=\int_0^2(2x-x^2)\,dx`,
                    String.raw`=\left.\left(x^2-\frac{x^3}{3}\right)\right|_0^2=\boxed{\frac43}`,
                ],
            },
        ],
    },
};
