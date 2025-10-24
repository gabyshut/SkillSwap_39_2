export const validateRequired = (value: string): string | null => {
  return value.trim() === "" ? "Поле обязательно для заполнения" : null;
};

export const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) ? null : "Неверный формат email";
};

export const validatePassword = (password: string): string | null => {
  return password.length >= 6
    ? null
    : "Пароль должен содержать минимум 6 символов";
};
