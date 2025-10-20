import styles from "./errorPage.module.css";
import Button from "../Button/Button";

export type ErrorPageProps = {
  title: string;
  message?: string;
  image?: string;
};

export const ErrorPage: React.FC<ErrorPageProps> = ({
  title,
  message,
  image,
}: ErrorPageProps) => {
  return (
    <>
      <div className={styles.errorPage}>
        <img className={styles.errorImage} src={image}></img>
        <h2 className={styles.errorTitle}>{title}</h2>
        <p className={styles.errorMessage}>{message}</p>
        <div className={styles.errorButtons}>
          <Button text="Сообщить об ошибке" color = 'secondary'></Button>
          <Button text="На главную"></Button>
        </div>
      </div>
    </>
  );
};
