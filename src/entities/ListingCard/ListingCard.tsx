import styles from "./ListingCard.module.css";

type ListingCardProps = {
  image: string;
  userInfo: {
    name: string;
    city: string;
    age: number;
  };
  skills: string[];
  desiredSkills: string[];
};

const getYearWord = (age: number) => {
  const lastDigit = age % 10;
  const lastTwo = age % 100;

  if (lastTwo >= 11 && lastTwo <= 14) return "лет";

  if (lastDigit === 1) return "год";
  if (lastDigit >= 2 && lastDigit <= 4) return "года";

  return "лет";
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
            {userInfo.city}, {userInfo.age} {getYearWord(userInfo.age)}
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
            {skills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
        </div>
        <div className={styles.skillsBlock}>
          <h4>Хочет научиться:</h4>
          <ul className={styles.skillsList}>
            {/**TODO: поменять на готовый компонент тега скила*/}
            {desiredSkills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
      {/**TODO: поменять на готовую кнопку*/}
      <button className={styles.button}>Подробнее</button>
    </div>
  );
};
