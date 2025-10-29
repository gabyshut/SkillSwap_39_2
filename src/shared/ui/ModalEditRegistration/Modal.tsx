import React, { useState, useEffect } from "react";
import { Modal } from "../../../shared/ui/modal/Modal";
import { useSkill } from "../../../features/skillDraft/model/useSkill";
import styles from "./Modal.module.css";
import Button from "../Button/Button";

const EditIcon = () => (
  <img 
    src="/assets/skills/edit.png" 
    alt="Редактировать" 
    width="24" 
    height="24" 
  />
);

type SkillModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
};

export const SkillModal: React.FC<SkillModalProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const { skill, loading, loadSkill, saveSkill } = useSkill();
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState("");

  useEffect(() => {
    if (isOpen) {
      loadSkill().then((loadedSkill) => {
        if (loadedSkill) {
          setEditedDescription(loadedSkill.description);
        }
      });
      setIsEditing(false);
    }
  }, [isOpen, loadSkill]);

  const handleEditToggle = async () => {
    if (isEditing) {
      if (skill) {
        const success = await saveSkill({
          ...skill,
          description: editedDescription,
        });
        if (success) {
          setIsEditing(false);
        }
      }
    } else {
      setIsEditing(true);
    }
  };

  const handleComplete = () => {
    onComplete?.();
    onClose();
  };

  if (!skill) return null;
  console.log("Skill data:", skill);
  console.log("Image URLs:", skill.imageURL);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.skillEditModal}>
        <h1>Ваше предложение</h1>
        <p className={styles.subtitle}>
          Пожалуйста, проверьте и подтвердите правильность данных
        </p>

        <div className={styles.skillContent}>
          <div className={styles.skillLeftPart}>
            <h2 className={styles.skillTitle}>{skill.title}</h2>
            <div className={styles.skillCategory}>
              {skill.category} / {skill.subcategory}
            </div>

            <div className={styles.skillDescriptionSection}>
              {isEditing ? (
                <textarea
                  value={editedDescription}
                  onChange={(e) => setEditedDescription(e.target.value)}
                  className={styles.descriptionTextarea}
                  rows={6}
                  placeholder="Опишите ваш навык..."
                />
              ) : (
                <div className={styles.descriptionText}>
                  {skill.description}
                </div>
              )}

              <div className={styles.modalActions}>
                <Button
                 endIcon={<EditIcon />}
                  text={
                    loading
                      ? "Сохранение..."
                      : isEditing
                        ? "Применить"
                        : "Редактировать"
                  }
                  onClick={handleEditToggle}
                  disabled={loading}
                  color={isEditing ? "primary" : "secondary"}
                />

                <Button
                  text="Готово"
                  onClick={handleComplete}
                  disabled={loading}
                  color="primary"
                />
              </div>
            </div>
          </div>
          <div className={styles.imagesGrid}>
            {skill.imageURL.slice(0, 4).map((imageUrl, index) => (
              <div
                key={index}
                className={`
  ${styles.imageItem} 
  ${index === 3 && skill.imageURL.length > 4 ? styles.lastWithOverlay : ""}
`}
              >
                <img
                  src={imageUrl}
                  alt={`${skill.title} ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />{" "}
                {index === 4 - 1 && skill.imageURL.length > 4 && (
                  <div className={styles.imageOverlay}>
                    <span className={styles.imagesCount}>
                      +{skill.imageURL.length - 4}
                    </span>
                  </div>
                )}{" "}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
