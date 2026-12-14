//TODO: слишком мало hp у босса, надо делать перерасчет

// for 2 groups (+-60 persons)
// export const BATTLE_CONFIG = {
//     maxHp: 2400,
//     rounds: 6,
//     teams: 10,
//     studentsPerTeam: 6,
//
//     damage: {
//         correct: 10,
//         partial: 5,
//     },
//     critical: {
//         damage: 20,
//     },
//
//     shield: {
//         round: 4,
//         requiredCorrect: 4,
//         damage: 30,
//     },
//     counterattack: {
//         afterRounds: [2, 4],
//         heal: 150,
//         damage: 100,
//         requiredTeams: 7,
//     },
// } as const;

// for 1 group (+- 20 persons)
// export const BATTLE_CONFIG = {
//     maxHp: 800,
//
//     rounds: 6,
//     teams: 4,
//     studentsPerTeam: 5,
//
//     damage: {
//         correct: 10,
//         partial: 5,
//     },
//
//     critical: {
//         damage: 15,
//     },
//
//     shield: {
//         round: 4,
//         requiredCorrect: 4,
//         damage: 25,
//     },
//
//     counterattack: {
//         afterRounds: [2, 4],
//         heal: 50,
//         damage: 35,
//         requiredTeams: 3,
//     },
// } as const;
//

// for 2 groups (40 pers)
// export const BATTLE_CONFIG = {
//     maxHp: 1600,
//     rounds: 6,
//     teams: 8,
//     studentsPerTeam: 5,
//
//     damage: {
//         correct: 10,
//         partial: 5,
//     },
//     critical: {
//         damage: 15,
//     },
//
//     shield: {
//         round: 4,
//         requiredCorrect: 4,
//         damage: 25,
//     },
//     counterattack: {
//         afterRounds: [2, 4],
//         heal: 100,
//         damage: 70,
//         requiredTeams: 6,
//     },
// } as const;

//for 1 group (18 pers)
export const BATTLE_CONFIG = {
    maxHp: 720,
    rounds: 6,
    teams: 4,
    studentsPerTeam: 6,

    damage: {
        correct: 10,
        partial: 5,
    },
    critical: {
        damage: 20,
    },

    shield: {
        round: 4,
        requiredCorrect: 4,
        damage: 30,
    },
    counterattack: {
        afterRounds: [2, 4],
        heal: 45,
        damage: 30,
        requiredTeams: 3,
    },
} as const;
