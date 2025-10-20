import React, { memo } from "react";
import styles from "./skillTag.module.css";

export type skillCategory =
  | "business"
  | "creation"
  | "foreign"
  | "education"
  | "home"
  | "health"
  | "addTeg";

interface SkillTagProps {
  name: string;
  category: string; //TODO: в будущем возможно заменить тип когда появяться типы для категорий
  className?: string;
}

export const SkillTag: React.FC<SkillTagProps> = memo(({ name, category }) => {
  return (
    <div className={`${styles.skillTeg} ${styles[category]}`} title={name}>
      {name}
    </div>
  );
});
