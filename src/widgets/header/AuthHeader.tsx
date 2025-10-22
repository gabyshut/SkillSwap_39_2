import styles from './AuthHeader.module.css';

type AuthHeaderProps = {
    name: string;
    avatar: string;
    onToggleTheme?: () => void;
    onOpenNotifications?: () => void;
    onOpenLikes?: () => void;
    onOpenProfile?: () => void;
};

export const AuthHeader: React.FC<AuthHeaderProps> = ({
    name,
    avatar,
    onToggleTheme,
    onOpenNotifications,
    onOpenLikes,
    onOpenProfile,
}) => {
    return (
        <div className={styles.authHeader}>
            <button
                className={`${styles.authHeaderButton} ${styles.authHeaderButtonTheme}`}
                onClick={onToggleTheme}
            ></button>

            <button
                className={`${styles.authHeaderButton} ${styles.authHeaderButtonNotifications}`}
                onClick={onOpenNotifications}
            ></button>

            <button
                className={`${styles.authHeaderButton} ${styles.authHeaderButtonLikes}`}
                onClick={onOpenLikes}
            ></button>

            <button
                className={styles.authHeaderProfile}
                onClick={onOpenProfile}
            >
                <span className={styles.authHeaderName}>{name}</span>
                <img
                    width='48'
                    height='48'
                    alt='User picture'
                    className={styles.authHeaderAvatar}
                    src={avatar}
                />
            </button>
        </div>
    );
};
