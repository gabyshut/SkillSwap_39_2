import styles from "./tagList.module.css";
import { useMemo, type FC } from 'react';
import { useSelector } from 'react-redux';
import { Button } from /*  импорт кнопки */;
import {
    filterSelectors
} from /*  импорт фильтров */;


export const TagList: FC = () => {
    //const dispatch = useAppDispatch();

    const type = useSelector(filterSelectors.selectFilterType);
    const sex = useSelector(filterSelectors.selectFilterSex);
    const filtredSkills = useSelector(filterSelectors.selectFilterSkills);
    const cityList = useSelector(filterSelectors.selectCityList);

    const items = useMemo(() => {
        // Тип
        const typeItems =
            type !== 'all'
                ? [
                      {/* */
                      }
                  ]
                : [];
        // Пол
        const sexItems =
            sex !== 'all'
                ? [
                      {/* */
                      }
                  ]
                : [];
        
        // Навыки
        const skillItems =
            filtredSkills !== 'all'
                ? [
                      {/* */
                      }
                  ]
                : [];

        // Города
        const cityItems =
            cityList !== 'all'
                ? [
                      {/* */
                      }
                  ]
                : [];
        
        }),

    if (!items.length) return null;

    return (
        <div className={styles['tag-list']}>
            {items.map(item => (
                <Button
                    key={item.key}
                    type="button"
                    onClick={item.onRemove}
                    tertiary
                    className={styles['tag-list__btn']}
                    label=""
                >
                    <span className={styles['tag-list__btn-text']}>
                        {item.label}
                        <svg
                            className={styles['tag-list__btn-icon']}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                        >
                            <path
                                d="M0 0 L24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="M24 0 L0 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>
                    </span>
                </Button>
            ))}
        </div>
    );
};
