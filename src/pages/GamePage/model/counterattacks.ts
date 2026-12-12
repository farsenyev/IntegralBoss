
interface ICounterattackOption {
    label: 'А' | 'Б' | 'В';
    latex?: string;
    text?: string;
}

interface ICounterattack {
    title: string;
    question: string;
    condition?: string;
    options: ICounterattackOption[];
    correct: 'А' | 'Б' | 'В';
    explanation: string;
}

export const COUNTERATTACKS: Record<
    number,
    ICounterattack
> = {
    2: {
        title: 'Ловушка подстановки',
        question: 'Какое из утверждений НЕВЕРНО, если',
        condition: String.raw`F'(x)=f(x)`,
        options: [
            {
                label: 'А',
                latex: String.raw`\int f(2x)\,dx=\frac12 F(2x)+C`,
            },
            {
                label: 'Б',
                latex: String.raw`\int 2xf(x^2)\,dx=F(x^2)+C`,
            },
            {
                label: 'В',
                latex: String.raw`\int f(x^2)\,dx=F(x^2)+C`,
            },
        ],
        correct: 'В',
        explanation:
            'В варианте В отсутствует множитель 2x, ' +
            'который возникает при дифференцировании F(x²).',
    },

    4: {
        title: 'Две первообразные',
        question:
            'Два студента решили один и тот же неопределённый ' +
            'интеграл и получили разные выражения. ' +
            'Могут ли оба ответа быть правильными?',
        options: [
            {
                label: 'А',
                text:
                    'Нет, правильная первообразная всегда ' +
                    'имеет единственный вид.',
            },
            {
                label: 'Б',
                text:
                    'Да, если полученные функции отличаются ' +
                    'на постоянную на рассматриваемом промежутке.',
            },
            {
                label: 'В',
                text:
                    'Да, если обе функции принимают одинаковое ' +
                    'значение хотя бы в одной точке.',
            },
        ],
        correct: 'Б',
        explanation:
            'Две первообразные одной функции на одном ' +
            'промежутке отличаются на произвольную постоянную.',
    },
};
