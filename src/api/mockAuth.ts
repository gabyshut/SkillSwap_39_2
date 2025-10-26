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
        skillCanTeach: [{ id: 9, name: 'Англ', description: '' }],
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
        if (user) {
            localStorage.setItem('token', user.token);
            return user;
        }
        throw new Error('Неверный email или пароль');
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
        localStorage.setItem('token', newUser.token);
        return newUser;
    },

    isAuthenticated() {
        return !!localStorage.getItem('token');
    },

    getCurrentUser() {
        const token = localStorage.getItem('token');
        return mock_users.find(u => u.token === token) || null;
    },

    getUser(id: number) {
        return mock_users.find(u => u.id === id) || null;
    },

    logout() {
        localStorage.removeItem('token');
    },

    readUsers() {
        return mock_users;
    },

    writeUsers(users: any[]) {
        mock_users.length = 0;
        mock_users.push(...users);
    },

    delay,
};
