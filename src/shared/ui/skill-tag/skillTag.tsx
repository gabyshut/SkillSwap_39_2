import React, { memo } from "react";
import styles from "./skillTag.module.css";

interface SkillTagProps {
  label: string;
  backgroundColor: string;
}

export const SkillTag: React.FC<SkillTagProps> = memo(({ label, backgroundColor }) => {
  return (
    <span className={styles.tag} style={{ background: backgroundColor }}>
    {label}
  </span>
  );
});
