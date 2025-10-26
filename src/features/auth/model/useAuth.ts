import { useState, useCallback, useEffect } from 'react';
import { mockAuth } from '../../../api/mockAuth';
import { userModel } from '../register-wizard/userModel';

export const useAuth = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);

    // Called on app start
    async function refreshUser() {
        setLoading(true);
        try {
            const currentUser = userModel.get();

            if (currentUser) {
                setUser(currentUser);
            } else {
                setUser(null);
            }
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    const handleLogin = useCallback(async (email: string, password: string) => {
        setLoading(true);
        setError(null);
        try {
            const res = await mockAuth.login(email, password);
            setUser(res);
            userModel.set(res);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка авторизации');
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

    const logout = () => {
        mockAuth.logout();
        userModel.clear();
        setUser(null);
    };

    useEffect(() => {
        refreshUser();
    }, []);

    return {
        loading,
        error,
        user,
        handleLogin,
        handleRegister,
        logout,
    };
};
