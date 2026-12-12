
import { BATTLE_CONFIG } from './battleConfig';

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

export interface IRoundDamage {
    teams: ITeamDamage[];
    total: number;
}

export interface ICounterattackResult {
    defended: boolean;
    healed: number;
    damage: number;
    nextHp: number;
}

export const calculateTeamDamage = (
    result: ITeamResult,
    round: number
): ITeamDamage => {
    const {
        studentsPerTeam,
        damage,
        critical,
        shield,
    } = BATTLE_CONFIG;

    const base =
        result.correct * damage.correct +
        result.partial * damage.partial;

    // Все участники команды решили правильно
    const criticalDamage =
        result.correct === studentsPerTeam
            ? critical.damage
            : 0;

    // Бонус щита только в четвёртом раунде
    const shieldDamage =
        round === shield.round &&
        result.correct >= shield.requiredCorrect
            ? shield.damage
            : 0;

    return {
        teamId: result.teamId,
        base,
        critical: criticalDamage,
        shield: shieldDamage,
        total: base + criticalDamage + shieldDamage,
    };
};

export const calculateRoundDamage = (
    results: ITeamResult[],
    round: number
): IRoundDamage => {
    const teams = results.map((result) =>
        calculateTeamDamage(result, round)
    );

    const total = teams.reduce(
        (sum, team) => sum + team.total,
        0
    );

    return {
        teams,
        total,
    };
};


export const calculateCounterattack = (
    currentHp: number,
    correctTeams: number
): ICounterattackResult => {
    const { maxHp, counterattack } = BATTLE_CONFIG;

    const defended =
        correctTeams >= counterattack.requiredTeams;

    // Если победили студенты — наносим урон
    const damage = defended
        ? counterattack.damage
        : 0;

    // Если победил босс — восстанавливаем HP
    const healed = defended
        ? 0
        : Math.min(
            counterattack.heal,
            maxHp - currentHp
        );

    const nextHp = Math.min(
        maxHp,
        Math.max(1, currentHp - damage + healed)
    );

    return {
        defended,
        damage,
        healed,
        nextHp,
    };
};

