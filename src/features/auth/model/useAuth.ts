import { useState, useCallback } from "react";
import { mockAuth }  from "../../../api/mockAuth";

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await mockAuth.login(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка авторизации");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRegister = useCallback(async (email: string, password: string, name?: string) => {
    setLoading(true);
    setError(null);
    try {
      await mockAuth.register(email, password, name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка регистрации");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    handleLogin,
    handleRegister,
    isAuthenticated: mockAuth.isAuthenticated,
    logout: mockAuth.logout,
  };
};