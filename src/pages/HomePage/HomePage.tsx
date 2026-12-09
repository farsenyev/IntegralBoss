import {CastleScene, type IntroPhase} from "../../components/CastleScene/CastleScene.tsx";

import styles from './HomePage.module.scss'
import type {IHomePageProps} from "./types.ts";
import {useEffect, useState} from "react";
import {FadeOverlay} from "../../components/FadeOveerlay/FadeOverlay.tsx";
import {ScrollButton} from "../../components/Buttons/ScrollButton.tsx";

export const HomePage = ({onStart, onSurrender}: IHomePageProps) => {
    const [phase, setPhase] = useState<IntroPhase>('idle');
    const [isFading, setIsFading] = useState(false);
    const [flightFinished, setFlightFinished] = useState(false);
    const [fadeFinished, setFadeFinished] = useState(false);
    const [selectedAction, setSelectedAction] = useState<
        'start' | 'surrender' | null
    >(null);

    useEffect(() => {
        if (!fadeFinished) return;

        if (selectedAction === 'surrender') {
            onSurrender();
            return;
        }

        if (selectedAction === 'start' && flightFinished) {
            onStart();
        }
    }, [flightFinished, fadeFinished, onStart, selectedAction, onSurrender]);

    return (
        <main className={styles.page}>
            <section
                className={`${styles.menu} ${
                    phase !== 'idle' ? styles.menuHidden : ''
                }`}
            >
                <header className={styles.heading}>
                    <span className={styles.eyebrow}>Зимнее испытание</span>

                    <h1 className={styles.title}>
                        Повелитель
                        <span>интегралов</span>
                    </h1>

                    <p className={styles.description}>
                        Шесть испытаний. Один повелитель.
                        <br />
                        Только знания помогут победить.
                    </p>
                </header>

                <div className={styles.actions}>
                    <ScrollButton
                        disabled={
                            phase !== 'idle' ||
                            (selectedAction !== null && selectedAction !== 'start')
                        }
                        onBurnStart={() => setSelectedAction('start')}
                        onBurned={() => setPhase('opening')}
                    >
                        Бросить вызов
                    </ScrollButton>

                    <ScrollButton
                        variant="secondary"
                        disabled={
                            phase !== 'idle' ||
                            (selectedAction !== null && selectedAction !== 'surrender')
                        }
                        onBurnStart={() => setSelectedAction('surrender')}
                        onBurned={() => setIsFading(true)}
                    >
                        Сдаться
                    </ScrollButton>
                </div>
            </section>

            <section className={styles.scene}>
                <CastleScene phase={phase} onGateOpened={() => setPhase('flying')} onFlightComplete={()=>setFlightFinished(true)} onFadeStart={()=>setIsFading(true)}/>
            </section>
            <FadeOverlay
                active={isFading}
                onComplete={() => setFadeFinished(true)}
            />
        </main>
    )
}