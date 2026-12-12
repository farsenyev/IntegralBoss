
import { useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

import {
    ROUND_TASKS,
    VARIANTS,
} from './model/roundTasks';

import { COUNTERATTACKS } from './model/counterattacks';

import styles from './RoundTasks.module.scss';

interface IRoundTasksProps {
    round: number;
    phase: 'round' | 'counterattack';
}

interface IMathFormulaProps {
    latex: string;
    display?: boolean;
}

const MathFormula = ({
                         latex,
                         display = true,
                     }: IMathFormulaProps) => {
    const html = katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        trust: false,
    });

    return (
        <span
            className={
                display ? styles.mathDisplay : styles.mathInline
            }
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
};

export const RoundTasks = ({
                               round,
                               phase,
                           }: IRoundTasksProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [showAnswer, setShowAnswer] = useState(false);

    const isCounterattack = phase === 'counterattack';

    const roundData = ROUND_TASKS[round];

    // Поддерживаем оба варианта reducer:
    // round может остаться равным 2/4
    // или уже стать 3/5.
    const counterRound = COUNTERATTACKS[round]
        ? round
        : round - 1;

    const counterattack = COUNTERATTACKS[counterRound];

    const openDialog = () => {
        dialogRef.current?.showModal();
    };

    const closeDialog = () => {
        dialogRef.current?.close();
    };

    return (
        <>
            <button
                type="button"
                className={styles.trigger}
                onClick={openDialog}
            >
                <span aria-hidden="true">✦</span>

                {isCounterattack
                    ? 'Вопрос контратаки'
                    : `Задания раунда ${round}`}
            </button>

            <dialog
                ref={dialogRef}
                className={styles.dialog}
                aria-labelledby="round-tasks-title"
                onClose={() => setShowAnswer(false)}
            >
                <div className={styles.inner}>
                    <header className={styles.header}>
                        <div className={styles.heading}>
              <span className={styles.eyebrow}>
                {isCounterattack
                    ? `КОНТРАТАКА ПОСЛЕ РАУНДА ${counterRound}`
                    : `РАУНД ${round}`}
              </span>

                            <h2
                                id="round-tasks-title"
                                className={styles.title}
                            >
                                {isCounterattack
                                    ? counterattack?.title
                                    : roundData?.title}
                            </h2>

                            <p className={styles.subtitle}>
                                {isCounterattack
                                    ? 'Теоретический вопрос · 30 секунд'
                                    : `${roundData?.topic} · ${roundData?.minutes} мин`}
                            </p>
                        </div>

                        <button
                            type="button"
                            className={styles.closeButton}
                            onClick={closeDialog}
                            aria-label="Закрыть задания"
                        >
                            ✕
                        </button>
                    </header>

                    {!isCounterattack && roundData && (
                        <>
                            <p className={styles.instruction}>
                                {roundData.instruction}
                            </p>

                            <div className={styles.grid}>
                                {roundData.tasks.map((task, index) => (
                                    <article
                                        key={VARIANTS[index]}
                                        className={styles.task}
                                    >
                    <span className={styles.variant}>
                      ВАРИАНТ {VARIANTS[index]}
                    </span>

                                        <MathFormula latex={task} />
                                    </article>
                                ))}
                            </div>

                            <p className={styles.note}>
                                Решения записывайте с основными шагами.
                                Для неопределённых интегралов укажите C.
                            </p>
                        </>
                    )}

                    {isCounterattack && counterattack && (
                        <div className={styles.counterattack}>
                            <div className={styles.question}>
                                <span>{counterattack.question}</span>

                                {counterattack.condition && (
                                    <MathFormula
                                        latex={counterattack.condition}
                                        display={false}
                                    />
                                )}
                            </div>

                            <div className={styles.options}>
                                {counterattack.options.map((option) => (
                                    <div
                                        key={option.label}
                                        className={styles.option}
                                    >
                    <span className={styles.optionLabel}>
                      {option.label}
                    </span>

                                        <div className={styles.optionContent}>
                                            {option.latex ? (
                                                <MathFormula latex={option.latex} />
                                            ) : (
                                                option.text
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {showAnswer && (
                                <div className={styles.answer}>
                                    <strong>
                                        Правильный ответ: {counterattack.correct}
                                    </strong>

                                    <p>{counterattack.explanation}</p>
                                </div>
                            )}

                            <button
                                type="button"
                                className={styles.answerButton}
                                onClick={() =>
                                    setShowAnswer((previous) => !previous)
                                }
                            >
                                {showAnswer
                                    ? 'Скрыть ответ'
                                    : 'Показать правильный ответ'}
                            </button>
                        </div>
                    )}
                </div>
            </dialog>
        </>
    );
};
