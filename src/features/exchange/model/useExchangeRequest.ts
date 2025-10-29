// features/exchange/model/useExchangeRequest.ts
import { ExchangeController } from '../exchangeController';
import { mockExchange } from '../../../api/mockExchange';
import type { ExchangeRequest } from '../../../api/mockExchange';
import { useState } from 'react';
import { useAuthContext } from '../../../app/providers/auth/authProvider';

export const useExchangeRequest = () => {
  const { user, loading, error: authError } = useAuthContext();
  const [error, setError] = useState<string | null>(null);

  // Проверка существующих заявок
  const checkDuplicateRequest = (fromUserId: number, toUserId: number, skillId: number): Promise<boolean> => {
    return mockExchange.getAll().then((exchanges) =>
        exchanges.some(
        (e) =>
            e.proposerId === fromUserId &&
            e.recipientId === toUserId &&
            e.offerSkillId === skillId &&
            e.status === 'PENDING'
        )
      );
  };

  const createExchangeRequest = async (toUserId: number, skillId: number) => {
    try {
      setError(null);
      if (loading) {
        throw new Error('Проверка авторизации в процессе...');
      }
      if (!user) {
        throw new Error('Пользователь не авторизован');
      }

      const fromUserId = user.id; // Предполагаем, что User имеет поле id

      // Проверка дубликатов
      const isDuplicate = await checkDuplicateRequest(fromUserId, toUserId, skillId);
      if (isDuplicate) {
        throw new Error('Такая заявка уже существует');
      }

      // Создание заявки
      const exchangeRequest: ExchangeRequest = {
        proposerId: fromUserId,
        recipientId: toUserId,
        offerSkillId: skillId,
        requestSkillId: skillId,
      };
      await ExchangeController.createExchange(exchangeRequest);

      return true;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : authError || 'Произошла ошибка при создании заявки'
      );
      return false;
    }
  };

  return { createExchangeRequest, error };
};
