const STORAGE_KEY = 'currentUser';

export const userModel = {
  get(): User | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Ошибка чтения пользователя из localStorage', e);
      return null;
    }
  },

  set(user: User) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Ошибка записи пользователя в localStorage', e);
    }
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.get();
  },
};