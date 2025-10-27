import React, { useState } from "react";
import { FormInput } from "../../../shared/ui/form-input/form-input";
import style from "./RegistrationStepThird.module.css";
import Button from "../../../shared/ui/Button/Button";

export const RegistrationStepThird: React.FC<{
  skillTitle: string;
  skillCategory: string;
  skillSubcategory: string;
  skillDescription: string;
  onChange: (field: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}> = ({
  skillTitle,
  skillCategory,
  skillSubcategory,
  skillDescription,
  onChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<{
    skillTitle?: string;
    skillCategory?: string;
    skillSubcategory?: string;
    skillDescription?: string;
  }>({});

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!skillTitle) newErrors.skillTitle = "Введите название навыка";
    if (!skillCategory) newErrors.skillCategory = "Введите категорию навыка";
    if (!skillSubcategory)
      newErrors.skillSubcategory = "Введите подкатегорию навыка";
    if (!skillDescription)
      newErrors.skillDescription = "Введите описание навыка";

    setErrors(newErrors);

    // Если есть ошибки, не идём дальше
    if (Object.keys(newErrors).length > 0) return;

    onNext();
  };

  return (
    <form onSubmit={handleNext} className={style.form}>
      <FormInput
        label="Название навыка"
        name="skillTitle"
        type="text"
        placeholder="Введите название вашего навыка"
        value={skillTitle}
        onChange={(e) => onChange("skillCanTeach.title", e.target.value)}
        error={!!errors.skillTitle}
        helperText={errors.skillTitle}
      />

      <FormInput
        label="Категория навыка"
        name="skillCategory"
        type="text"
        placeholder="Выберите категорию навыка"
        value={skillCategory}
        onChange={(e) => onChange("skillCanTeach.category", e.target.value)}
        error={!!errors.skillCategory}
        helperText={errors.skillCategory}
      />

      <FormInput
        label="Подкатегория навыка"
        name="skillSubcategory"
        type="text"
        placeholder="Выберите подкатегорию навыка"
        value={skillSubcategory}
        onChange={(e) => onChange("skillCanTeach.subcategory", e.target.value)}
        error={!!errors.skillSubcategory}
        helperText={errors.skillSubcategory}
      />

      <FormInput
        label="Описание навыка"
        name="skillDescription"
        type="text"
        placeholder="Коротко опишите, чему можете научить"
        value={skillDescription}
        onChange={(e) => onChange("skillCanTeach.description", e.target.value)}
        error={!!errors.skillDescription}
        helperText={errors.skillDescription}
      />

      <div className={style.buttons}>
        <Button
          text="Назад"
          color="secondary"
          className={style.back_button}
          onClick={onBack}
        />
        <Button
          text="Продолжить"
          color="primary"
          className={style.next_button}
        />
      </div>
    </form>
  );
};
