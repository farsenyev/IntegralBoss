
import {
    calculateCounterattack,
    calculateRoundDamage,
    type ITeamResult,
} from './battle';

import { BATTLE_CONFIG } from './battleConfig';

export type TBattlePhase =
    | 'round'
    | 'counterattack'
    | 'finished';

export type TBattleOutcome =
    | 'victory'
    | 'defeat'
    | null;

type TBattleEvent =
    | {
    type: 'round';
    round: number;
    damage: number;
}
    | {
    type: 'counterattack';
    round: number;
    defended: boolean;
    damage: number;
    healed: number;
};

interface IBattleSnapshot {
    hp: number;
    round: number;
    phase: TBattlePhase;
    outcome: TBattleOutcome;
    lastEvent: TBattleEvent | null;
}

export interface IBattleState extends IBattleSnapshot {
    history: IBattleSnapshot[];
}

export type TBattleAction =
    | {
    type: 'SUBMIT_ROUND';
    results: ITeamResult[];
}
    | {
    type: 'RESOLVE_COUNTERATTACK';
    correctTeams: number;
}
    | {
    type: 'UNDO';
}
    | {
    type: 'RESET';
};

export const initialBattleState: IBattleState = {
    hp: BATTLE_CONFIG.maxHp,
    round: 1,
    phase: 'round',
    outcome: null,
    lastEvent: null,
    history: [],
};

const getSnapshot = (
    state: IBattleState
): IBattleSnapshot => ({
    hp: state.hp,
    round: state.round,
    phase: state.phase,
    outcome: state.outcome,
    lastEvent: state.lastEvent,
});

const commit = (
    state: IBattleState,
    next: IBattleSnapshot
): IBattleState => ({
    ...next,
    history: [
        ...state.history,
        getSnapshot(state),
    ],
});

const isValidResults = (
    results: ITeamResult[]
): boolean => {
    const { teams, studentsPerTeam } = BATTLE_CONFIG;

    return (
        results.length === teams &&
        new Set(
            results.map((result) => result.teamId)
        ).size === teams &&
        results.every(
            ({ teamId, correct, partial }) =>
                Number.isInteger(teamId) &&
                teamId >= 1 &&
                teamId <= teams &&
                Number.isInteger(correct) &&
                Number.isInteger(partial) &&
                correct >= 0 &&
                partial >= 0 &&
                correct + partial <= studentsPerTeam
        )
    );
};

export const battleReducer = (
    state: IBattleState,
    action: TBattleAction
): IBattleState => {
    switch (action.type) {
        case 'SUBMIT_ROUND': {
            if (
                state.phase !== 'round' ||
                !isValidResults(action.results)
            ) {
                return state;
            }

            const { total } = calculateRoundDamage(
                action.results,
                state.round
            );

            const lastRound =
                state.round === BATTLE_CONFIG.rounds;

            // TODO:  убрать это условие, но надо сделать минимум нужных раундов
            // До финала у босса остаётся минимум 1 HP.
            const hp = Math.max(
                lastRound ? 0 : 1,
                state.hp - total
            );

            const victory = lastRound && hp === 0;

            const hasCounterattack =
                !lastRound &&
                BATTLE_CONFIG.counterattack.afterRounds.some(
                    (round) => round === state.round
                );

            if (lastRound) {
                return commit(state, {
                    hp,
                    round: state.round,
                    phase: 'finished',
                    outcome: victory ? 'victory' : 'defeat',
                    lastEvent: {
                        type: 'round',
                        round: state.round,
                        damage: total,
                    },
                });
            }

            return commit(state, {
                hp,
                round: hasCounterattack
                    ? state.round
                    : state.round + 1,
                phase: hasCounterattack
                    ? 'counterattack'
                    : 'round',
                outcome: null,
                lastEvent: {
                    type: 'round',
                    round: state.round,
                    damage: total,
                },
            });
        }

        case 'RESOLVE_COUNTERATTACK': {
            if (
                state.phase !== 'counterattack' ||
                !Number.isInteger(action.correctTeams) ||
                action.correctTeams < 0 ||
                action.correctTeams > BATTLE_CONFIG.teams
            ) {
                return state;
            }

            const result = calculateCounterattack(
                state.hp,
                action.correctTeams
            );

            return commit(state, {
                hp: result.nextHp,
                round: state.round + 1,
                phase: 'round',
                outcome: null,
                lastEvent: {
                    type: 'counterattack',
                    round: state.round,
                    defended: result.defended,
                    damage: result.damage,
                    healed: result.healed,
                },
            });
        }

        case 'UNDO': {
            const previous = state.history.at(-1);

            if (!previous) {
                return state;
            }

            return {
                ...previous,
                history: state.history.slice(0, -1),
            };
        }

        case 'RESET': {
            return {
                ...initialBattleState,
                history: [],
            };
        }

        default:
            return state;
    }
};
