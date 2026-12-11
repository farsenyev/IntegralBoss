
import styles from './YouDiedScreen.module.scss';

interface IYouDiedScreenProps {
    onComplete: () => void;
}

export const YouDiedScreen = ({onComplete,}: IYouDiedScreenProps) => {
    return (
        <main className={styles.screen}>
            <h1
                className={styles.message}
                onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget) {
                        onComplete();
                    }
                }}
            >
                YOU DIED
            </h1>
        </main>
    );
};
