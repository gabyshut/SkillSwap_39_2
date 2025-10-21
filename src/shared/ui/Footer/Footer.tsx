import styles from './Footer.module.css';
import logo from '../../../stories/assets/logo.svg';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerLogo}>
                    <a href='#' className={styles.footerLogoLink}>
                        <img
                            className={styles.footerLogoIcon}
                            src={logo}
                            alt='логотип SkillSwap'
                        />
                    </a>
                    <span className={styles.textLogo}>SkillSwap</span>
                </div>

                <nav className={styles.footerMenu}>
                    <ul className={styles.footerMenuList}>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                О проекте
                            </a>
                        </li>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                Все навыки
                            </a>
                        </li>
                    </ul>

                    <ul className={styles.footerMenuList}>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                Контакты
                            </a>
                        </li>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                Блог
                            </a>
                        </li>
                    </ul>

                    <ul className={styles.footerMenuList}>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                Политика конфиденциальности
                            </a>
                        </li>
                        <li className={styles.footerMenuList}>
                            <a className={styles.footerMenuLink} href='#'>
                                Пользовательское соглашение
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
            <div className={styles.footerBottom}>
                <p>SkillSwap — 2025</p>
            </div>
        </footer>
    );
}
