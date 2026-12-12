
import { useState, type Dispatch } from 'react';

import {
    calculateCounterattack,
    calculateRoundDamage,
    type ITeamResult,
} from './model/battle';

import { BATTLE_CONFIG } from './model/battleConfig';

import type {
    IBattleState,
    TBattleAction,
} from './model/battleReducer';

import styles from './BattleControls.module.scss';

interface IBattleControlsProps {
    battle: IBattleState;
    dispatch: Dispatch<TBattleAction>;
}

type TScoreField = 'correct' | 'partial';

interface ITeamDraft {
    teamId: number;
    correct: number | null;
    partial: number | null;
}

const SCORES = Array.from(
    { length: BATTLE_CONFIG.studentsPerTeam + 1 },
    (_, index) => index
);

const TEAM_COUNTS = Array.from(
    { length: BATTLE_CONFIG.teams + 1 },
    (_, index) => index
);

const EMPTY_RESULTS: ITeamDraft[] = Array.from(
    { length: BATTLE_CONFIG.teams },
    (_, index) => ({
        teamId: index + 1,
        correct: null,
        partial: null,
    })
);

export const BattleControls = ({
                                   battle,
                                   dispatch,
                               }: IBattleControlsProps) => {
    const [resultsByRound, setResultsByRound] = useState<
        Record<number, ITeamDraft[]>
    >({});

    const [answersByRound, setAnswersByRound] = useState<
        Record<number, number>
    >({});

    const [isConfirming, setIsConfirming] = useState(false);

    const results =
        resultsByRound[battle.round] ?? EMPTY_RESULTS;

    // Только полностью заполненные команды
    const completedResults = results.filter(
        (team): team is ITeamResult =>
            team.correct !== null && team.partial !== null
    );

    const allTeamsReady =
        completedResults.length === BATTLE_CONFIG.teams;

    // Предварительный урон
    const roundDamage = calculateRoundDamage(
        completedResults,
        battle.round
    );

    const remainingHp = Math.max(
        0,
        battle.hp - roundDamage.total
    );

    // Контратака
    const correctTeams = answersByRound[battle.round];

    const counterattack =
        correctTeams !== undefined
            ? calculateCounterattack(battle.hp, correctTeams)
            : null;

    // Изменение результатов команды
    const changeScore = (
        teamId: number,
        field: TScoreField,
        value: number | null
    ) => {
        setIsConfirming(false);

        setResultsByRound((previous) => {
            const current =
                previous[battle.round] ?? EMPTY_RESULTS;

            return {
                ...previous,
                [battle.round]: current.map((team) =>
                    team.teamId === teamId
                        ? { ...team, [field]: value }
                        : team
                ),
            };
        });
    };

    // Подтверждение результатов раунда
    const submitRound = () => {
        if (
            battle.phase !== 'round' ||
            !allTeamsReady
        ) {
            return;
        }

        if (!isConfirming) {
            setIsConfirming(true);
            return;
        }

        dispatch({
            type: 'SUBMIT_ROUND',
            results: completedResults.map((team) => ({
                ...team,
            })),
        });

        setIsConfirming(false);
    };

    // Применение результата контратаки
    const resolveCounterattack = () => {
        if (
            battle.phase !== 'counterattack' ||
            correctTeams === undefined
        ) {
            return;
        }

        dispatch({
            type: 'RESOLVE_COUNTERATTACK',
            correctTeams,
        });
    };

    // Отмена последнего действия
    const undoAction = () => {
        setIsConfirming(false);
        dispatch({ type: 'UNDO' });
    };

    return (
        <aside
            className={styles.panel}
            aria-label="Управление битвой"
        >
            {battle.phase === 'round' && (
                <section className={styles.body}>
                    <h3>Результаты раунда {battle.round}</h3>

                    <p className={styles.hint}>
                        Укажи количество правильных и частичных
                        решений. Остальные считаются неправильными.
                    </p>

                    <div className={styles.tableHeader}>
                        <span>Команда</span>
                        <span>Верно</span>
                        <span>Частично</span>
                        <span>Урон</span>
                    </div>

                    <div className={styles.teamList}>
                        {results.map((team) => {
                            const damage = roundDamage.teams.find(
                                (item) => item.teamId === team.teamId
                            );

                            return (
                                <div
                                    className={styles.teamRow}
                                    key={team.teamId}
                                >
                                    <span>№ {team.teamId}</span>

                                    {/* Правильные решения */}
                                    <select
                                        aria-label={`Команда ${team.teamId}, правильные решения`}
                                        value={team.correct ?? ''}
                                        onChange={(event) =>
                                            changeScore(
                                                team.teamId,
                                                'correct',
                                                event.target.value === ''
                                                    ? null
                                                    : Number(event.target.value)
                                            )
                                        }
                                    >
                                        <option value="" disabled>
                                            —
                                        </option>

                                        {SCORES.filter(
                                            (score) =>
                                                score + (team.partial ?? 0) <=
                                                BATTLE_CONFIG.studentsPerTeam
                                        ).map((score) => (
                                            <option key={score} value={score}>
                                                {score}
                                            </option>
                                        ))}
                                    </select>

                                    {/* Частичные решения */}
                                    <select
                                        aria-label={`Команда ${team.teamId}, частичные решения`}
                                        value={team.partial ?? ''}
                                        onChange={(event) =>
                                            changeScore(
                                                team.teamId,
                                                'partial',
                                                event.target.value === ''
                                                    ? null
                                                    : Number(event.target.value)
                                            )
                                        }
                                    >
                                        <option value="" disabled>
                                            —
                                        </option>

                                        {SCORES.filter(
                                            (score) =>
                                                score + (team.correct ?? 0) <=
                                                BATTLE_CONFIG.studentsPerTeam
                                        ).map((score) => (
                                            <option key={score} value={score}>
                                                {score}
                                            </option>
                                        ))}
                                    </select>

                                    <strong>
                                        {damage?.total ?? '—'}
                                    </strong>
                                </div>
                            );
                        })}
                    </div>

                    <div className={styles.summary}>
            <span>
              {allTeamsReady
                  ? 'Урон за раунд'
                  : 'Предварительный урон'}
            </span>

                        <strong>−{roundDamage.total} HP</strong>
                    </div>

                    <p className={styles.hint}>
                        Заполнено команд: {completedResults.length} из{' '}
                        {BATTLE_CONFIG.teams}.
                    </p>

                    {allTeamsReady && (
                        <p className={styles.hint}>
                            После удара у босса останется {remainingHp} HP.
                        </p>
                    )}

                    {isConfirming && (
                        <p className={styles.hint}>
                            Подтверди нанесение {roundDamage.total} урона
                            боссу.
                        </p>
                    )}
                </section>
            )}

            {battle.phase === 'counterattack' && (
                <section className={styles.body}>
                    <h3>Контратака босса!</h3>

                    <p className={styles.hint}>
                        Теоретический вопрос после раунда{' '}
                        {battle.round}.
                    </p>

                    <label
                        className={styles.counterattackLabel}
                        htmlFor="counterattack-teams"
                    >
                        Сколько команд ответило правильно?
                    </label>

                    <select
                        id="counterattack-teams"
                        className={styles.counterattackSelect}
                        value={correctTeams ?? ''}
                        onChange={(event) =>
                            setAnswersByRound((previous) => ({
                                ...previous,
                                [battle.round]: Number(event.target.value),
                            }))
                        }
                    >
                        <option value="" disabled>
                            Выберите результат
                        </option>

                        {TEAM_COUNTS.map((count) => (
                            <option key={count} value={count}>
                                {count} из {BATTLE_CONFIG.teams}
                            </option>
                        ))}
                    </select>

                    {counterattack && (
                        <>
                            <div className={styles.summary}>
                            <span>
                              {counterattack.defended
                                  ? 'Защита успешна!'
                                  : 'Босс восстанавливается'}
                            </span>

                                <strong>
                                    {counterattack.defended
                                        ? `−${counterattack.damage} HP`
                                        : `+${counterattack.healed} HP`}
                                </strong>
                            </div>

                            <p className={styles.hint}>
                                После контратаки у босса будет{' '}
                                {counterattack.nextHp} HP.
                            </p>
                        </>
                    )}
                </section>
            )}

            {battle.phase === 'finished' && (
                <section className={styles.body}>
                    <h3>
                        {battle.outcome === 'victory'
                            ? 'Повелитель побеждён!'
                            : 'Повелитель выстоял!'}
                    </h3>

                    <p className={styles.hint}>
                        Битва завершена.
                    </p>

                    <div className={styles.summary}>
                        <span>Оставшееся здоровье</span>
                        <strong>{battle.hp} HP</strong>
                    </div>
                </section>
            )}

            <footer className={styles.footer}>
                {battle.phase === 'round' && (
                    <>
                        <button
                            type="button"
                            className={styles.primaryButton}
                            disabled={!allTeamsReady}
                            onClick={submitRound}
                        >
                            {isConfirming
                                ? `Подтвердить −${roundDamage.total} HP`
                                : 'Нанести урон'}
                        </button>

                        {isConfirming && (
                            <button
                                type="button"
                                className={styles.undoButton}
                                onClick={() => setIsConfirming(false)}
                            >
                                Отмена подтверждения
                            </button>
                        )}
                    </>
                )}

                {battle.phase === 'counterattack' && (
                    <button
                        type="button"
                        className={styles.primaryButton}
                        disabled={correctTeams === undefined}
                        onClick={resolveCounterattack}
                    >
                        Применить результат
                    </button>
                )}

                <button
                    type="button"
                    className={styles.undoButton}
                    disabled={battle.history.length === 0}
                    onClick={undoAction}
                >
                    ↶ Отменить действие
                </button>
            </footer>
        </aside>
    );
};
