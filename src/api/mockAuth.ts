const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let mock_users = [
  { id: 1, email: "user@example.com", password: "password123", name: "User", token: "mock_token_1" },
];
let nextId = 2;

export const mockAuth = {
  async login(email: string, password: string) {
    await delay(Math.random() * 200 + 300);
    const user = mock_users.find((u) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("token", user.token);
      return user;
    }
    throw new Error("Неверный email или пароль");
  },

  async register(email: string, password: string, name?: string) {
    await delay(Math.random() * 200 + 300);
    if (mock_users.some((u) => u.email === email)) {
      throw new Error("Этот email уже используется");
    }
    const newUser = { id: nextId++, email, password, name: name || "New User", token: `mock_token_${nextId}` };
    mock_users.push(newUser);
    localStorage.setItem("token", newUser.token);
    return newUser;
  },

  isAuthenticated() {
    return !!localStorage.getItem("token");
  },

  getCurrentUser() {
    const token = localStorage.getItem("token");
    return mock_users.find((u) => u.token === token) || null;
  },

  logout() {
    localStorage.removeItem("token");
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