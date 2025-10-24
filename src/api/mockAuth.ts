const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

type MockUser = {
    email: string;
    password: string;
    token: string;
    id: number;
} & User;

let mock_users: MockUser[] = [
    {
        id: 1,
        email: 'user@example.com',
        password: 'password123',
        name: 'Иван Иванов',
        token: 'mock_token_1',
        age: '25',
        avatarUrl: 'src/stories/assets/avatar.png',
        gender: 'Мужской',
        images: [],
        location: '123',
        skillCanTeach: [],
        subcategoriesWantToLearn: [],
    },
];
let nextId = 2;

export const mockAuth = {
    async login(email: string, password: string) {
        await delay(Math.random() * 200 + 300);
        const user = mock_users.find(
            u => u.email === email && u.password === password
        );
        if (!user) throw new Error('Неверный email или пароль');
        return user;
    },

    async register(
        email: string,
        password: string,
        name?: string
    ): Promise<MockUser> {
        await delay(Math.random() * 200 + 300);
        if (mock_users.some(u => u.email === email)) {
            throw new Error('Этот email уже используется');
        }
        const newUser: MockUser = {
            id: nextId++,
            email,
            name: name || 'New User',
            age: '30 лет',
            password,
            avatarUrl: 'src/stories/assets/avatar.png',
            gender: 'Мужской',
            location: 'Москва',
            token: `mock_token_${nextId}`,
            skillCanTeach: [],
            subcategoriesWantToLearn: [],
            images: [],
        };

        mock_users.push(newUser);
        return newUser;
    },

    isAuthenticated(token?: string): boolean {
        return !!mock_users.find(u => u.token === token);
    },


    getCurrentUser(token?: string): MockUser | null {
        if (!token) return null;
        return mock_users.find(u => u.token === token) || null;
    },

    async logout(): Promise<void> {
        // В моковой версии ничего не делаем.
        await delay(100);
    },

    readUsers() {
        return mock_users;
    },

    writeUsers(users: MockUser[]) {
        mock_users = [...users];
    },

    delay,
};
