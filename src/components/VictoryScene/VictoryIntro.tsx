import { useEffect } from 'react';

import styles from './VictoryIntro.module.scss';

interface IVictoryIntroProps {
    onComplete: () => void;
}

const DURATION = 3200;

export const VictoryIntro = ({
                                 onComplete,
                             }: IVictoryIntroProps) => {
    useEffect(() => {
        const timeout = window.setTimeout(
            onComplete,
            DURATION
        );

        return () => window.clearTimeout(timeout);
    }, [onComplete]);

    return (
        <div className={styles.screen}>
            <h1 className={styles.title}>
                VICTORY
            </h1>
        </div>
    );
};