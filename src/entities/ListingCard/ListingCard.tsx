import styles from './ListingCard.module.css';

type ListingCardProps = {
    image: string;
    userInfo: {
        name: string;
        city: string;
        age: string;
    };
    skills: Skill[];
    desiredSkills: Subcategory[];
};

export const ListingCard: React.FC<ListingCardProps> = ({
    image,
    userInfo,
    skills,
    desiredSkills,
}: ListingCardProps) => {
    return (
        <div className={styles.card}>
            <div className={styles.user}>
                <img className={styles.userImage} src={image}></img>
                <div className={styles.userDescription}>
                    <h3>{userInfo.name}</h3>
                    <p>
                        {userInfo.city}, {userInfo.age}
                    </p>
                </div>
                {/**TODO: заменить на кнопку лайка */}
                <button className={styles.likeButton}>like</button>
            </div>
            <div className={styles.skillsContainer}>
                <div className={styles.skillsBlock}>
                    <h4>Может научить:</h4>
                    <ul className={styles.skillsList}>
                        {/**TODO: поменять на готовый компонент тега скила*/}
                        {skills.map(({ name, id }) => (
                            <li key={id}>{name}</li>
                        ))}
                    </ul>
                </div>
                <div className={styles.skillsBlock}>
                    <h4>Хочет научиться:</h4>
                    <ul className={styles.skillsList}>
                        {/**TODO: поменять на готовый компонент тега скила*/}
                        {desiredSkills.map(({ name, id }) => (
                            <li key={id}>{name}</li>
                        ))}
                    </ul>
                </div>
            </div>
            {/**TODO: поменять на готовую кнопку*/}
            <button className={styles.button}>Подробнее</button>
        </div>
    );
};
