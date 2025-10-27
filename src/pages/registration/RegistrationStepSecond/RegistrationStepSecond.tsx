import React, { useState } from "react";
import { FormInput } from "../../../shared/ui/form-input/form-input";
import style from "./RegistrationStepSecond.module.css";
import EditIcon from "../../../../public/assets/icons/edit.svg";
import Button from "../../../shared/ui/Button/Button";

export const RegistrationStepSecond: React.FC<{
  name: string;
  birthday: string;
  gender: string;
  city: string;
  skillCategory: string;
  skillSubcategory: string;
  onChange: (field: string, value: string) => void;
  onNext?: () => void;
  onBack?: () => void;
}> = ({
  name,
  birthday,
  gender,
  city,
  skillCategory,
  skillSubcategory,
  onChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<{
    name?: string;
    birthday?: string;
    gender?: string;
    city?: string;
    skillCategory?: string;
    skillSubcategory?: string;
  }>({});

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!name) newErrors.name = "Введите имя";
    if (!birthday) newErrors.birthday = "Введите дату рождения";
    if (!gender) newErrors.gender = "Выберите пол";
    if (!city) newErrors.city = "Введите город";
    if (!skillCategory) newErrors.skillCategory = "Введите категорию навыка";
    if (!skillSubcategory)
      newErrors.skillSubcategory = "Введите подкатегорию навыка";

    setErrors(newErrors);

    // Если есть ошибки, не идём дальше
    if (Object.keys(newErrors).length > 0) return;

    onNext?.();
  };

  return (
    <form onSubmit={handleNext} className={style.form}>
      {/* 🧑‍🎨 Блок смены аватара */}
      <div className={style.avatarBlock}>
        <div className={style.avatarPreview}>
          <img
            src="/assets/icons/avatar-placeholder.svg"
            alt="Аватар"
            className={style.avatarImage}
          />
        </div>
        <button
          type="button"
          className={style.avatarButton}
          onClick={() => alert("Открыть выбор аватара")}
        >
          Сменить аватар
        </button>
      </div>

      {/* Имя */}
      <FormInput
        label="Имя"
        name="name"
        type="text"
        placeholder="Введите имя"
        value={name}
        onChange={(e) => onChange("name", e.target.value)}
        error={!!errors.name}
        helperText={errors.name}
        icon={<img src={EditIcon} alt="edit" />}
      />

      {/* Дата рождения и пол */}
      <div className={style.birthday_gender_block}>
        <div className={style.birthday}>
          <label className={style.label}>Дата рождения</label>
          <FormInput
            placeholder="Здесь будет DataPicker"
            value={birthday}
            onChange={(e) => onChange("birthday", e.target.value)}
            error={!!errors.birthday}
            helperText={errors.birthday}
          />
        </div>
        <div className={style.gender}>
          <label className={style.label}>Пол</label>
          <FormInput
            placeholder="Здесь будет Select выбора пола"
            value={gender}
            onChange={(e) => onChange("gender", e.target.value)}
            error={!!errors.gender}
            helperText={errors.gender}
          />
        </div>
      </div>

      {/* Город */}
      <div>
        <label className={style.label}>Город</label>
        <FormInput
          placeholder="Здесь будет Select выбора города"
          value={city}
          onChange={(e) => onChange("city", e.target.value)}
          error={!!errors.city}
          helperText={errors.city}
        />
      </div>

      {/* Категория и подкатегория */}
      <div className={style.categorySelect}>
        <FormInput
          label="Категория"
          name="skillCategory"
          type="text"
          placeholder="Введите категорию навыка"
          value={skillCategory}
          onChange={(e) => onChange("skillCanTeach.category", e.target.value)}
          error={!!errors.skillCategory}
          helperText={errors.skillCategory}
        />

        <FormInput
          label="Подкатегория"
          name="skillSubcategory"
          type="text"
          placeholder="Введите подкатегорию навыка"
          value={skillSubcategory}
          onChange={(e) =>
            onChange("skillCanTeach.subcategory", e.target.value)
          }
          error={!!errors.skillSubcategory}
          helperText={errors.skillSubcategory}
        />
      </div>

      {/* Кнопки */}
      <div className={style.buttons}>
        <Button
          text="Назад"
          color="secondary"
          className={style.back_button}
          onClick={onBack}
        />
        <Button
          text="Далее"
          color="primary"
          className={style.next_button}
        />
      </div>
    </form>
  );
};
