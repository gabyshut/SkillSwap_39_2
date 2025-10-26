import { mockAuth } from '../../api/mockAuth';
import {
    mockExchange,
    type ExchangeRequest,
    type Exchange,
} from '../../api/mockExchange';
import { mockNotifications } from '../../api/mockNotification';

export const ExchangeController = {
    /**
     * Create a new exchange and notify the recipient
     */
    async createExchange(req: ExchangeRequest): Promise<Exchange> {
        let exchange: Exchange;
        try {
            exchange = await mockExchange.post(req);
        } catch (error) {
            throw new Error('cant create exchange:');
        }

        const user = mockAuth.getCurrentUser();
        if (!user) {
            throw new Error('no user found');
        }
        mockNotifications.post({
            type: 'OFFER',
            user: user,
            recipientId: req.recipientId,
            date: Date.now(),
        });

        return exchange;
    },

    /**
     * Update an exchange (accept/decline) and notify the recipient
     */
    async updateExchange(
        id: number,
        status: 'ACCEPTED' | 'DECLINED' | 'DONE'
    ): Promise<Exchange | null> {
        let updated = null;
        try {
            updated = await mockExchange.update({ id, status });
        } catch (error) {
            throw new Error('cant update exchange');
        }

        if (!updated) {
            throw new Error('cant find exchange');
        }

        const user = mockAuth.getUserById(updated.proposerId);
        if (!user) {
            throw new Error('no user found');
        }

        if (status !== 'DONE') {
            mockNotifications.post({
                type: status,
                user: user,
                recipientId: updated.recipientId,
                date: Date.now(),
            });
        }

        return updated;
    },
};
