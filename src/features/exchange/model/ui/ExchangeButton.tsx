import React from 'react';
import { useExchangeRequest } from '../useExchangeRequest';
import './ExchangeButton.css';

interface ExchangeButtonProps {
  toUserId: number;
  skillId: number;
}

const ExchangeButton: React.FC<ExchangeButtonProps> = ({ toUserId, skillId }) => {
  const { createExchangeRequest, error } = useExchangeRequest();
  console.log('ExchangeButton render - toUserId:', toUserId, 'skillId:', skillId); // Отладка

  const handleClick = async () => {
    const success = await createExchangeRequest(toUserId, skillId);
    if (success) {
      alert('Заявка на обмен успешно отправлена!');
    }
  };

  return (
    <div>
      <button onClick={handleClick} className='exchange-button'>
        Предложить обмен
      </button>
      {error && <p className='error'>{error}</p>}
    </div>
  );
};

export default ExchangeButton;
