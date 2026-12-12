
import { useEffect, useReducer, useRef } from 'react';

import { BattleScene } from '../../components/BattleScene/BattleScene';
import { BossHPBar } from '../../components/Boss/BossHPBar';

import { BattleControls } from './BattleControls';
import { BATTLE_CONFIG } from './model/battleConfig';

import {
    battleReducer,
    initialBattleState,
} from './model/battleReducer';

import styles from './GamePage.module.scss';
import {RoundTasks} from "./RoundTasks.tsx";

interface IGamePageProps {
    onDefeat: () => void;
    onVictory: () => void;
}

export const GamePage = ({
                             onDefeat,
                             onVictory,
                         }: IGamePageProps) => {
    const [battle, dispatch] = useReducer(
        battleReducer,
        initialBattleState
    );

    const finishedHandledRef = useRef(false);

    const isFinished = battle.phase === 'finished';

    // Переход на соответствующий финальный экран
    useEffect(() => {
        if (!isFinished || finishedHandledRef.current) {
            return;
        }

        if (battle.outcome === 'victory') {
            finishedHandledRef.current = true;
            onVictory();
        }

        if (battle.outcome === 'defeat') {
            finishedHandledRef.current = true;
            onDefeat();
        }
    }, [isFinished, battle.outcome, onVictory, onDefeat]);

    return (
        <main className={styles.page}>
            {/* 3D-сцена */}
            <div className={styles.scene}>
                <BattleScene
                    hitId={battle.history.length}
                    hitDamage={battle.lastEvent?.damage ?? 0}
                />
            </div>

            {/* Здоровье босса */}
            <header className={styles.bossHealth}>
                <h2 className={styles.bossName}>
                    Повелитель интегралов
                </h2>

                <BossHPBar
                    hp={battle.hp}
                    maxHp={BATTLE_CONFIG.maxHp}
                />

                <span className={styles.hpText}>
          {battle.hp} / {BATTLE_CONFIG.maxHp} HP
        </span>
            </header>

            {/* Управление битвой */}
            {battle.phase !== 'finished'  && (
                <>
                    <RoundTasks
                        key={`${battle.phase}-${battle.round}`}
                        round={battle.round}
                        phase={battle.phase}
                    />

                    <BattleControls
                        battle={battle}
                        dispatch={dispatch}
                    />
                </>
            )}
        </main>
    );
};
