export type NotificationStatus = 'new' | 'viewed';

export type NotificationType = 'OFFER' | 'ACCEPTED' | 'DECLINED';

export type NotificatonUser = Pick<User, 'id' | 'gender' | 'name'>;

export interface Notification {
    id: number;
    user: NotificatonUser;
    type: NotificationType;
    date: string;
    status: NotificationStatus;
}
