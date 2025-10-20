import styles from "./ListingCard.module.css";
import { LikeButton } from "../../shared/ui/like-button/likeButton.tsx";
import { SkillTag } from "../../shared/ui/skill-tag/skillTag.tsx";
import Button from "../../shared/ui/Button/Button.tsx";
import React from "react";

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
        <img
          className={styles.userImage}
          src={image}
          alt="Аватар пользователя"
        ></img>
        <div className={styles.userDescription}>
          <h3>{userInfo.name}</h3>
          <p>
            {userInfo.city}, {userInfo.age}
          </p>
        </div>
        <LikeButton />
      </div>
      <div className={styles.skillsContainer}>
        <div className={styles.skillsBlock}>
          <h4>Может научить:</h4>
          <ul className={styles.skillsList}>
            {skills.length <= 2
              ? skills.map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag name={name} category={name} />
                  </li> // TODO: доделать реализацию динамического окрашивания тегов, нужно менять компонент SkillTag
                ))
              : skills.slice(0, 2).map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag name={name} category={name} />
                  </li>
                ))}
            {skills.length > 2 && (
              <SkillTag name={`+${skills.length - 2}`} category={"plus"} /> // TODO: здесь также нужно доработать пропсы у тега
            )}
          </ul>
        </div>
        <div className={styles.skillsBlock}>
          <h4>Хочет научиться:</h4>
          <ul className={styles.skillsList}>
            {desiredSkills.length <= 2
              ? desiredSkills.map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag name={name} category={name} />
                  </li> // TODO: доделать реализацию динамического окрашивания тегов, нужно менять компонент SkillTag
                ))
              : desiredSkills.slice(0, 2).map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag name={name} category={name} />
                  </li>
                ))}
            {desiredSkills.length > 2 && (
              <SkillTag name={`+${skills.length - 2}`} category={"plus"} />
            )}
          </ul>
        </div>
      </div>
      <Button className={styles.button} text={"Подробнее"} />
    </div>
  );
};
