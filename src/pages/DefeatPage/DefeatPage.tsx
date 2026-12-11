
import { DefeatScene } from '../../components/DefeatScene/DefeatScene';
import styles from './DefeatPage.module.scss';

export const DefeatPage = () => {
    return (
        <main className={styles.page}>
            <div className={styles.scene} aria-hidden="true">
                <DefeatScene />
            </div>
            <div className={styles.fadeIn} aria-hidden="true" />
        </main>
    );
};
