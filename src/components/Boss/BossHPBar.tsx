
import styles from './BossHPBar.module.scss';

interface IBossHealthProps {
    hp: number;
    maxHp: number;
}

const FLAMES_COUNT = 20;

export const BossHPBar = ({
                               hp,
                               maxHp,
                           }: IBossHealthProps) => {
    const percentage = maxHp > 0
        ? Math.max(0, Math.min(100, (hp / maxHp) * 100))
        : 0;

    return (
        <header className={styles.bossHealth}>
            <h2 className={styles.bossName}>
                Повелитель интегралов
            </h2>

            <div
                className={styles.hpBar}
                role="progressbar"
                aria-label="Здоровье босса"
                aria-valuemin={0}
                aria-valuemax={maxHp}
                aria-valuenow={hp}
            >
                <div
                    className={styles.hpFill}
                    style={{ width: `${percentage}%` }}
                >
                    <span className={styles.energyFlow} />

                    {Array.from({ length: FLAMES_COUNT }, (_, index) => (
                        <span
                            key={index}
                            className={styles.flame}
                            style={{
                                left: `${(index / FLAMES_COUNT) * 100}%`,
                                animationDelay: `${-(index % 5) * 0.21}s`,
                                animationDuration: `${0.9 + (index % 4) * 0.2}s`,
                            }}
                        />
                    ))}
                </div>
            </div>

            <span className={styles.hpText}>
        {hp} / {maxHp} HP
      </span>
        </header>
    );
};
