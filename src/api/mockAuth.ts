import { LocalStorageDb } from './utilis/db';
import { delay } from './utilis/delay';

const STORAGE_KEY = 'mock_users';

type DbUser = {
  password: string;
  token: string;
} & User;

export type UserRegistrationRequest = Omit<
  DbUser,
  'id' | 'subcategoriesWantToLearn'
>;

const mockUser: DbUser = {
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
  id: 1,
  subcategoriesWantToLearn: [],
};

class UserService {
  private static instance: UserService;
  private db: LocalStorageDb;

  constructor(model: LocalStorageDb) {
    this.db = model;
  }

  addMockUser() {
    const newUser: DbUser = {
      ...mockUser,
    };

    this.db.saveDB([newUser]);

    return this;
  }

  static getInstance() {
    if (!UserService.instance) {
      UserService.instance = new UserService(new LocalStorageDb(STORAGE_KEY));
    }
    return UserService.instance;
  }

  async login(email: string, password: string): Promise<User> {
    let users: DbUser[] = this.db.loadDB() || [];

    const user = users.find(u => u.email === email && u.password === password);

    return user ? delay(user) : Promise.reject('Неверный email или пароль');
  }

  async register(user: UserRegistrationRequest): Promise<User> {
    let users: DbUser[] = this.db.loadDB() || [];

    if (users.some(u => u.email === user.email)) {
      return Promise.reject('Этот email уже используется');
    }

    let id = this.db.loadId();
    const newUser: DbUser = {
      id: id++,
      subcategoriesWantToLearn: [],
      ...user,
    };

    this.db.saveId(String(id));
    this.db.saveDB([...users, newUser]);

    return delay(newUser);
  }

  isAuthenticated(token: string): boolean {
    let users: DbUser[] = this.db.loadDB() || [];
    return !!users.find(u => u.token === token);
  }

  getCurrentUser(token?: string): DbUser | null {
    let users: DbUser[] = this.db.loadDB() || [];
    if (!token) return null;
    return users.find(u => u.token === token) || null;
  }

  getUserById(id: number): DbUser | null {
    let users: DbUser[] = this.db.loadDB() || [];

    return users.find(u => u.id === id) || null;
  }

  async logout(): Promise<void> {
    // В моковой версии ничего не делаем.
    await delay(100);
  }

  readUsers() {
    let users: DbUser[] = this.db.loadDB() || [];
    return users;
  }

  writeUsers(users: DbUser[]) {
    this.db.saveDB(users);
  }
}

export const mockAuth = UserService.getInstance().addMockUser();
