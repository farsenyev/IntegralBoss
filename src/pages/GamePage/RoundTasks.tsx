
import { useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

import { BATTLE_CONFIG } from './model/battleConfig';
import { ROUND_TASKS, VARIANTS } from './model/roundTasks';
import { ROUND_SOLUTIONS } from './model/roundSolutions';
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

    const [showSolutions, setShowSolutions] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    const isCounterattack = phase === 'counterattack';

    const roundData = ROUND_TASKS[round];
    const solutions = ROUND_SOLUTIONS[round];

    const variants = VARIANTS.slice(
        0,
        BATTLE_CONFIG.studentsPerTeam
    );

    const tasks = roundData?.tasks.slice(
        0,
        BATTLE_CONFIG.studentsPerTeam
    ) ?? [];

    const counterRound = COUNTERATTACKS[round]
        ? round
        : round - 1;

    const counterattack = COUNTERATTACKS[counterRound];

    const openDialog = () => {
        setShowSolutions(false);
        setSelectedVariant(0);
        setShowAnswer(false);

        if (!dialogRef.current?.open) {
            dialogRef.current?.showModal();
        }
    };

    const closeDialog = () => {
        dialogRef.current?.close();
    };

    const handleClose = () => {
        setShowSolutions(false);
        setSelectedVariant(0);
        setShowAnswer(false);
    };

    const activeSolution =
        solutions?.variants[selectedVariant];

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
                onClose={handleClose}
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
                            aria-label="Закрыть"
                        >
                            ✕
                        </button>
                    </header>

                    {!isCounterattack && roundData && (
                        <>
                            <div className={styles.viewSwitch}>
                                <button
                                    type="button"
                                    className={`${styles.viewButton} ${
                                        !showSolutions
                                            ? styles.viewButtonActive
                                            : ''
                                    }`}
                                    aria-pressed={!showSolutions}
                                    onClick={() => setShowSolutions(false)}
                                >
                                    Задания
                                </button>

                                <button
                                    type="button"
                                    className={`${styles.viewButton} ${
                                        showSolutions
                                            ? styles.viewButtonActive
                                            : ''
                                    }`}
                                    aria-pressed={showSolutions}
                                    onClick={() => setShowSolutions(true)}
                                >
                                    Показать решения
                                </button>
                            </div>

                            {!showSolutions ? (
                                <>
                                    <p className={styles.instruction}>
                                        {roundData.instruction}
                                    </p>

                                    <div className={styles.grid}>
                                        {tasks.map((task, index) => (
                                            <article
                                                key={variants[index]}
                                                className={styles.task}
                                            >
                        <span className={styles.variant}>
                          ВАРИАНТ {variants[index]}
                        </span>

                                                <MathFormula latex={task} />
                                            </article>
                                        ))}
                                    </div>

                                    <p className={styles.note}>
                                        Запишите основные шаги решения.
                                        Для неопределённых интегралов укажите C.
                                    </p>
                                </>
                            ) : (
                                <section className={styles.solutions}>
                                    <nav
                                        className={styles.variantTabs}
                                        aria-label="Выбор варианта решения"
                                    >
                                        {variants.map((variant, index) => (
                                            <button
                                                key={variant}
                                                type="button"
                                                className={`${styles.variantTab} ${
                                                    selectedVariant === index
                                                        ? styles.variantTabActive
                                                        : ''
                                                }`}
                                                aria-pressed={selectedVariant === index}
                                                onClick={() => setSelectedVariant(index)}
                                            >
                                                {variant}
                                            </button>
                                        ))}
                                    </nav>

                                    {activeSolution && (
                                        <article className={styles.solutionCard}>
                                            <div className={styles.solutionHeading}>
                        <span>
                          ВАРИАНТ {variants[selectedVariant]}
                        </span>

                                                <span>РЕШЕНИЕ</span>
                                            </div>

                                            <div className={styles.problem}>
                                                <MathFormula
                                                    latex={tasks[selectedVariant]}
                                                />
                                            </div>

                                            <div className={styles.solutionSteps}>
                                                {activeSolution.steps.map(
                                                    (step, index) => (
                                                        <div
                                                            key={`${selectedVariant}-${index}`}
                                                            className={styles.solutionStep}
                                                        >
                                                            <MathFormula latex={step} />
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </article>
                                    )}

                                    <div className={styles.grading}>
                                        {solutions?.intro && (
                                            <p className={styles.solutionIntro}>
                                                {solutions.intro}
                                            </p>
                                        )}

                                        <p>
                                            <strong>10 баллов:</strong>{' '}
                                            Правильный метод, вычисления и ответ.
                                        </p>

                                        <p>
                                            <strong>5 баллов:</strong>{' '}
                                            {solutions?.fivePoints}
                                        </p>

                                        <p>
                                            <strong>0 баллов:</strong>{' '}
                                            Неверный метод или отсутствие
                                            содержательного решения.
                                        </p>
                                    </div>
                                </section>
                            )}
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
