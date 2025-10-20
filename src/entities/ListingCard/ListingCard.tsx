import styles from "./ListingCard.module.css";
import { LikeButton } from "../../shared/ui/like-button/likeButton.tsx";
import { SkillTag } from "../../shared/ui/skill-tag/skillTag.tsx";
import Button from "../../shared/ui/Button/Button.tsx";
import React from "react";
import { tagColors } from "../../shared/lib/constants/constants.ts";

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
              ? skills.map(({name, id}) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={tagColors[name] || "var(--tag-plus)"}
                    />
                  </li>
                ))
              : skills.slice(0, 2).map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={tagColors[name] || "var(--tag-plus)"}
                    />
                  </li>
                ))}
            {skills.length > 2 && (
              <li>
                <SkillTag
                  label={`+${skills.length - 2}`}
                  backgroundColor={"var(--tag-plus)"}
                />
              </li>
            )}
          </ul>
        </div>
        <div className={styles.skillsBlock}>
          <h4>Хочет научиться:</h4>
          <ul className={styles.skillsList}>
            {desiredSkills.length <= 2
              ? desiredSkills.map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag label={name} backgroundColor={tagColors[name] || "var(--tag-plus)"} />
                  </li>
                ))
              : desiredSkills.slice(0, 2).map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag label={name} backgroundColor={tagColors[name] || "var(--tag-plus)"} />
                  </li>
                ))}
            {desiredSkills.length > 2 && (
              <SkillTag label={`+${skills.length - 2}`} backgroundColor={"var(--tag-plus)"} />
            )}
          </ul>
        </div>
      </div>
      <Button className={styles.button} text={"Подробнее"} />
    </div>
  );
};
