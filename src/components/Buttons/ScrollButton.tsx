import { useRef, useState } from 'react';
import type { AnimationEvent, ReactNode } from 'react';
import styles from './ScrollButton.module.scss';

interface IScrollButtonProps {
    children: ReactNode;
    onBurned: () => void;
    onBurnStart?: () => void;
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
}

export const ScrollButton = ({
                                 children,
                                 onBurned,
                                 onBurnStart,
                                 disabled = false,
                                 variant = 'primary',
                             }: IScrollButtonProps) => {
    const [burning, setBurning] = useState(false);
    const completedRef = useRef(false);

    const handleClick = () => {
        if (disabled || burning) return;

        setBurning(true);
        onBurnStart?.();
    };

    const handleBurnEnd = (event: AnimationEvent<HTMLSpanElement>) => {
        if (event.target !== event.currentTarget || completedRef.current) {
            return;
        }

        completedRef.current = true;
        onBurned();
    };

    return (
        <button
            type="button"
            className={[
                styles.scrollButton,
                styles[variant],
                burning ? styles.burning : '',
            ].join(' ')}
            onClick={handleClick}
            disabled={disabled}
        >
      <span className={styles.content}>
        <span className={styles.paper} aria-hidden="true" />
        <span className={styles.label}>{children}</span>
      </span>

            {burning && (
                <span
                    className={styles.burnEdge}
                    onAnimationEnd={handleBurnEnd}
                    aria-hidden="true"
                >
          <span className={styles.spark} />
          <span className={styles.spark} />
          <span className={styles.spark} />
        </span>
            )}
        </button>
    );
};