import {CastleScene} from "../../components/CastleScene/CastleScene.tsx";

import styles from './HomePage.module.scss'
import type {IHomePageProps} from "./types.ts";

export const HomePage = ({onStart, onSurrender}: IHomePageProps) => {
    return (
        <main className={styles.page}>
            <section className={styles.menu}>
                <h1>Integral Boss</h1>

                <button onClick={onStart}>Start Battle</button>
                <button onClick={onSurrender}>Surrender</button>
            </section>

            <section className={styles.scene}>
                <CastleScene/>
            </section>
        </main>
    )
}