import style from "./profile-info.module.css";
import { FormInput } from "../../../../shared/ui/form-input/form-input";
import EditIcon from '../../../../../public/assets/icons/edit.svg?react';
import IconEditGallery from "../../../../../public/assets/icons/gallery-edit.svg?react";
import defaultUserIcon from "../../../../../public/assets/icons/default-user-icon.png";
import { useEffect, useRef, useState } from "react";
import Button from "../../../../shared/ui/Button/Button.tsx";
import {
  getUserLocalStorage,
  updateUserInStorage,
} from "../../../../shared/utils/getDataLocalStorage.ts";
import {
  validateEmail,
  validatePassword,
  validateRequired,
} from "../../../../shared/utils/validators.ts";
import { convertFileToBase64 } from "../../../../shared/utils/convertFileToBase64.ts";

export const ProfileInfo = () => {
  const [showChangePasswordField, setChangePasswordField] = useState(false);
  const handleChangePasswordField = () => {
    setChangePasswordField(
      (showChangePasswordField) => !showChangePasswordField
    );
  };
  const [formValue, setFormValue] = useState<UserProfileInLocalStorage>(() => {
    const user = getUserLocalStorage();
    return user
      ? {
          ...user,
          birthDay: user.birthDay ? new Date(user.birthDay) : null,
        }
      : ({} as UserProfileInLocalStorage);
  });

  const [isDisabled, setIsDisabled] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    location: "",
    description: "",
    birthDay: "",
  });

  const setData = <K extends keyof UserProfileInLocalStorage>(
    field: K,
    value: UserProfileInLocalStorage[K]
  ) => {
    setFormValue((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleChange =
    (
      field: keyof UserProfileInLocalStorage,
      validator: (value: string) => string | null
    ) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      const message = validator(value);
      setErrors((prev) => ({ ...prev, [field]: message || "" }));
      setData(field, value);
    };

  // const handleDropdownChange =
  //   (field: keyof UserProfileInLocalStorage, validator: (value: string) => { message: string | null }) =>
  //     (value: string | string[]) => {
  //       if (typeof value === 'string') {
  //         const {message} = validator(value);
  //         setErrors(prev => ({...prev, [field]: message || ''}));
  //         setData(field, value);
  //       }
  //     };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      updateUserInStorage(formValue);
      setIsDisabled(true);
    } catch (error) {
      console.log("Ошибка при сохранении данных в localStorage:", error);
    }
  };

  const handleIconClick = () => {
    if (fileRef.current) {
      fileRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const changeAvatar = await convertFileToBase64(file);
        setData("avatarUrl", changeAvatar);
      } catch (error) {
        console.error("Ошибка при преобразовании файла в base64:", error);
      }
    }
  };

  useEffect(() => {
    const isDisabled = Object.values(errors).some((error) => error !== "");
    setIsDisabled(isDisabled);
  }, [errors]);

  return (
    <div className={style.profile_info}>
      <form className={style.form} onSubmit={handleSubmit}>
        <FormInput
          label="Почта"
          name="email"
          type="email"
          placeholder="Введите email"
          value={formValue.email}
          onChange={handleChange("email", validateEmail)}
          error={!!errors.email}
          helperText={errors.email}
          icon={<EditIcon />}
        />
        <span
          className={style.change_password}
          onClick={handleChangePasswordField}
        >
          Изменить пароль
        </span>
        {showChangePasswordField && (
          <FormInput
            label="Пароль"
            name="password"
            type="password"
            placeholder="Введите ваш пароль"
            value={formValue.password}
            onChange={handleChange("password", validatePassword)}
            error={!!errors.password}
            helperText={errors.password}
          />
        )}
        <FormInput
          label="Имя"
          name="name"
          type="text"
          placeholder="Введите имя"
          value={formValue.name}
          onChange={handleChange("name", validateRequired)}
          error={!!errors.name}
          helperText={errors.name}
          icon={<EditIcon />}
        />
        <div className={style.birthday_gender_block}>
          <div className={style.birthday}>
            <label className={style.label}>Дата рождения</label>
            <FormInput placeholder="Здесь DataPicker"></FormInput>{" "}
            {/* TODO: добавить DataPicker */}
          </div>
          <div className={style.gender}>
            <label className={style.label}>Пол</label>
            <FormInput placeholder="Здесь Select выбора пола"></FormInput>{" "}
            {/* TODO: добавить Select */}
          </div>
        </div>
        <div>
          <label className={style.label}>Город</label>
          <FormInput placeholder="Здесь Select выбора Города"></FormInput>{" "}
          {/* TODO: добавить Select */}
        </div>
        <textarea value={"Здесь TextArea для информации О себе"}></textarea>{" "}
        {/* TODO: добавить FormTextArea */}
        <Button
          text={"Сохранить"}
          color={"primary"}
          className={style.save_button}
          disabled={isDisabled}
        />
      </form>
      <div className={style.card}>
        <img
          src={formValue.avatarUrl || defaultUserIcon}
          alt="Аватар пользователя"
          className={style.avatar}
        />
        <IconEditGallery
          className={style.icon_edit_gallery}
          onClick={handleIconClick}
        />
        <input
          type="file"
          id="avatar"
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
          ref={fileRef}
        />
      </div>
    </div>
  );
};
