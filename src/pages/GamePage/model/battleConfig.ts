export const BATTLE_CONFIG = {
    maxHp: 2,
    rounds: 6,
    teams: 1,
    studentsPerTeam: 6,

    damage: {
        correct: 10,
        partial: 5,
        criticalBonus: 20,
        shieldBonus: 30,
    },
} as const;
