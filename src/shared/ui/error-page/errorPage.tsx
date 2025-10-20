import styles from './errorPage.module.css';

export type ErrorPageProps = {
    title: string;
    message?: string;
    image?: string;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({title, message, image}: ErrorPageProps) => {
    return(<>
    <div className={styles.errorPage}>
        <img className={styles.errorImage} src={image}></img>
        <h2 className={styles.errorTitle}>{title}</h2>
        <p className={styles.errorMessage}>{message}</p>
        <div className={styles.errorButtons}>
            <button>
                Сообщить об ошибке
            </button>
            <button>
                На главную
            </button>
        </div>
    </div>
    </>
    )
}