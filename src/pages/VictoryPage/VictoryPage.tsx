import { BattleScene } from '../../components/BattleScene/BattleScene';

import styles from './VictoryPage.module.scss';

export const VictoryPage = () => {
    return (
        <main className={styles.page}>
            <div className={styles.scene}>
                <BattleScene mode="victory" hitId={0} hitDamage={0} />
            </div>
        </main>
    );
};