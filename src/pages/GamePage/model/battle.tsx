import {BATTLE_CONFIG} from "./battleConfig.ts";

export interface ITeamResult {
    teamId: number;
    correct: number;
    partial: number;
}

export interface ITeamDamage {
    teamId: number;
    base: number;
    critical: number;
    shield: number;
    total: number;
}

export const calculateTeamDamage = (
    result: ITeamResult,
    round: number
): ITeamDamage => {
    const { correct, partial, teamId } = result;

    const { studentsPerTeam, damage } = BATTLE_CONFIG;

    if (
        !Number.isInteger(correct) ||
        !Number.isInteger(partial) ||
        correct < 0 ||
        partial < 0 ||
        correct + partial > studentsPerTeam
    ) {
        throw new Error(`Некорректные результаты команды ${teamId}`);
    }

    const base =
        correct * damage.correct +
        partial * damage.partial;

    const critical =
        correct === studentsPerTeam
            ? damage.criticalBonus
            : 0;

    const shield =
        round === 4 && correct >= 4
            ? damage.shieldBonus
            : 0;

    return {
        teamId,
        base,
        critical,
        shield,
        total: base + critical + shield,
    };
};

export const calculateRoundDamage = (
    results: ITeamResult[],
    round: number
) => {
    const teams = results.map((result) =>
        calculateTeamDamage(result, round)
    );

    const total = teams.reduce(
        (sum, team) => sum + team.total,
        0
    );

    return { teams, total };
};

export const calculateCounterattack = (
    currentHp: number,
    correctTeams: number
) => {
    if (
        !Number.isInteger(correctTeams) ||
        correctTeams < 0 ||
        correctTeams > BATTLE_CONFIG.teams
    ) {
        throw new Error('Некорректное количество команд');
    }

    const defended = correctTeams >= 7;

    const nextHp = defended
        ? Math.max(0, currentHp - 100)
        : Math.min(BATTLE_CONFIG.maxHp, currentHp + 150);

    return {
        defended,
        damage: defended ? currentHp - nextHp : 0,
        healed: defended ? 0 : nextHp - currentHp,
        nextHp,
    };
};