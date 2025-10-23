import styles from './AuthHeader.module.css';
import Notifications from '../notification/Notifications';
import { useClickOutside } from '../../shared/hooks/useClickOutside';
import { useEffect, useState } from 'react';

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
    onOpenLikes,
    onOpenProfile,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useClickOutside(() => setIsOpen(false));

    const toggleNotificationList = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen(prev => !prev);
    };

    /** Close select on ESC */
    useEffect(() => {
        const closeOnEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', closeOnEsc);

        return () => {
            window.removeEventListener('keydown', closeOnEsc);
        };
    }, []);

    return (
        <div className={styles.authHeader} ref={dropdownRef}>
            <button
                className={`${styles.authHeaderButton} ${styles.authHeaderButtonTheme}`}
                onClick={onToggleTheme}
            ></button>

            <button
                className={`${styles.authHeaderButton} ${styles.authHeaderButtonNotifications}`}
                onClick={toggleNotificationList}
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
            {isOpen && (
                <div className={styles.dropdown}>
                    <Notifications />
                </div>
            )}
        </div>
    );
};
