import React, { memo } from "react";
import styles from "./errorsPage.module.css";
import {
    ErrorPage,
    type ErrorPageProps,
} from '../../../../shared/ui/error-page/errorPage';
import Footer from '../../../../shared/ui/Footer/Footer';
import { Header } from '../../../../widgets/header/Header';

interface FullErrorPageProps {
    errorType: '404' | '500';
}

const ErrorsPage: React.FC<FullErrorPageProps> = ({
    errorType,
}: FullErrorPageProps) => {
    const errorData: Record<'404' | '500', ErrorPageProps> = {
        '404': {
            title: 'Страница не найдена',
            message:
                'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже',
            image: 'src/stories/assets/error404.svg',
        },
        '500': {
            title: 'На сервере произошла ошибка',
            message: 'Попробуйте позже или вернитесь на главную страницу',
            image: 'src/stories/assets/error500.svg',
        },
    };

    const data = errorData[errorType];

    return (
        <div className={styles.errorPage}>
            <Header />
            <main className={styles.mainError}>
                <ErrorPage
                    title={data.title}
                    message={data.message}
                    image={data.image}
                />
            </main>
            <Footer />
        </div>
    );
};

export default memo(ErrorsPage);

//<ErrorsPage errorType="404" />
