import type { Notification } from '../types/Notification';

let id = 1;
let currentUser: number;

const mockData: Notification[] = [
    {
        id: id++,
        recipientId: 2,
        user: { id: 3, name: 'Николай', gender: 'Мужской' },
        type: 'ACCEPTED',
        date: Date.now(),
        status: 'new',
    },
    {
        id: id++,
        recipientId: 1,
        user: { id: 4, name: 'Татьяна', gender: 'Женский' },
        type: 'OFFER',
        date: Date.now(),
        status: 'new',
    },
    {
        id: id++,
        recipientId: 2,
        user: { id: 4, name: 'Татьяна', gender: 'Женский' },
        type: 'OFFER',
        date: Date.now(),
        status: 'new',
    },
    {
        id: id++,
        recipientId: 1,
        user: { id: 5, name: 'Олег', gender: 'Мужской' },
        type: 'OFFER',
        date: Date.now() - 86400000, // вчера
        status: 'viewed',
    },
    {
        id: 4,
        recipientId: 1,
        user: { id: 6, name: 'Игорь', gender: 'Мужской' },
        type: 'ACCEPTED',
        date: new Date(2025, 4, 23).getTime(), //'23 мая',
        status: 'viewed',
    },
];

export const mockNotifications = {
    post(n: Omit<Notification, 'status' | 'id'>) {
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

        const newNotificaton: Notification = { ...n, status: 'new', id: id++ };
        console.log('🚀 ~ newNotificaton:', newNotificaton);

        localStorage.setItem(
            'notifications',
            JSON.stringify([...parsed, newNotificaton])
        );
        return Promise.resolve(newNotificaton);
    },
    update(notification: Notification) {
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
            if (n.id === notification.id) {
                return { ...n, ...notification };
            }

            return n;
        });

        localStorage.setItem('notifications', JSON.stringify(updated));
        return Promise.resolve(updated);
    },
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
            if (n.recipientId === currentUser) {
                n.status = 'viewed';
            }

            return n;
        });

        localStorage.setItem('notifications', JSON.stringify(updated));
        return Promise.resolve(updated);
    },
    deleteAll() {
        localStorage.removeItem('notifications');
    },
    get(): Promise<Notification[]> {
        if (!currentUser) {
            return Promise.reject('no user');
        }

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

        return Promise.resolve(
            (parsed as Notification[]).filter(
                p => p.recipientId === currentUser
            )
        );
    },
    clearViewed() {
        if (!currentUser) {
            return Promise.reject('no user');
        }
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

        const updated = parsed.filter(
            n => n.status !== 'viewed' && n.recipientId === currentUser
        );

        localStorage.setItem('notifications', JSON.stringify(updated));

        return Promise.resolve(updated as Notification[]);
    },
    init(id: number) {
        currentUser = id;
        localStorage.setItem('notifications', JSON.stringify(mockData));
    },
};
