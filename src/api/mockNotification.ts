import type { Notification } from '../types/Notification';

const mockData = [
    {
        id: 1,
        user: { name: 'Николай', gender: 'Мужской' },
        type: 'ACCEPTED',
        date: 'сегодня',
        status: 'new',
    },
    {
        id: 2,
        user: { name: 'Татьяна', gender: 'Женский' },
        type: 'OFFER',
        date: 'сегодня',
        status: 'new',
    },
    {
        id: 3,
        user: { name: 'Олег', gender: 'Мужской' },
        type: 'OFFER',
        date: 'вчера',
        status: 'viewed',
    },
    {
        id: 4,
        user: { name: 'Игорь', gender: 'Мужской' },
        type: 'ACCEPTED',
        date: '23 мая',
        status: 'viewed',
    },
];

export const mockNotifications = {
    // post(n: Notification) {}, TODO
    // delete(id: string) {}, // TODO
    read(id: Notification['id']): Promise<Notification[]> {
        const res = localStorage.getItem('notifications');
        let parsed: Notification[];
        try {
            parsed = JSON.parse(res || '');
        } catch {
            console.error(
                'cant parse notifications in Local Storate, return empty string'
            );
            return Promise.reject('Error');
        }

        const updated = parsed.map(n => {
            if (n.id === id) {
                n.status = 'viewed';
            }

            return n;
        });

        localStorage.setItem('notifications', JSON.stringify(updated));
        return Promise.resolve(updated);
    },
    readAll(): Promise<Notification[]> {
        const res = localStorage.getItem('notifications');
        let parsed: Notification[];
        try {
            parsed = JSON.parse(res || '');
        } catch {
            console.error(
                'cant parse notifications in Local Storate, return empty string'
            );
            return Promise.reject('Error');
        }

        const updated = parsed.map(n => {
            n.status = 'viewed';

            return n;
        });

        localStorage.setItem('notifications', JSON.stringify(updated));
        return Promise.resolve(updated);
    },
    deleteAll() {
        localStorage.removeItem('notifications');
    },
    get(): Promise<Notification[]> {
        const res = localStorage.getItem('notifications');
        let parsed: Notification[];
        try {
            parsed = JSON.parse(res || '');
        } catch {
            console.error(
                'cant parse notifications in Local Storate, return empty string'
            );
            return Promise.reject('Error');
        }

        return Promise.resolve(parsed as Notification[]);
    },
    clearViewed() {
        const res = localStorage.getItem('notifications');
        let parsed: Notification[];
        try {
            parsed = JSON.parse(res || '');
        } catch {
            console.error(
                'cant parse notifications in Local Storate, return empty string'
            );
            return Promise.reject('Error');
        }

        const updated = parsed.filter(n => n.status !== 'viewed');

        localStorage.setItem('notifications', JSON.stringify(updated));

        return Promise.resolve(updated as Notification[]);
    },
    init() {
        localStorage.setItem('notifications', JSON.stringify(mockData));
    },
};
