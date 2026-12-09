

import styles from './FadeOverlay.module.scss';

interface IFadeOverlayProps {
    active: boolean;
    onComplete: () => void;
}

export const FadeOverlay = ({active, onComplete}: IFadeOverlayProps) => {
    return (
        <div
            className={`${styles.overlay} ${active ? styles.visible : ''}`}
            aria-hidden="true"
            onTransitionEnd={(event) => {
                if (
                    active &&
                    event.propertyName === 'opacity' &&
                    event.target === event.currentTarget
                ) {
                    onComplete();
                }
            }}
        />
    );
};
