import { useState, useCallback } from "react";
import { mockAuth } from "../../../api/mockAuth";
import { userModel } from "../register-wizard/userModel";

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);https://github.com/PM-YandexPracticum/SkillSwap_39_2/pulls
  const [user, setUser] = useState<User | null>(userModel.get());

  const handleLogin = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await mockAuth.login(email, password);
      setUser(res);
      userModel.set(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка авторизации");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRegister = useCallback(
    async (email: string, password: string, name?: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await mockAuth.register(email, password, name);
        setUser(res);
        userModel.set(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ошибка регистрации");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    mockAuth.logout(); // может просто сбрасывать токен
    userModel.clear();
    setUser(null);
  }, []);

  return {
    loading,
    error,
    user,
    handleLogin,
    handleRegister,
    isAuthenticated: () => userModel.isAuthenticated(),
    logout,
  };
};
