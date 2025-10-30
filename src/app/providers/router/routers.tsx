export const routes = {
  home: "/",
  catalog: "/catalog",
  skills: (skillId = ":skillId") => `/skills/${skillId}`,
  favorites: "/favorites",

  profile: {
    public: (id = ":id") => `/profile/${id}`,
    private: "/profile",
    favorites: "/profile/favorites",
  },

  auth: {
    register: "/auth/register",
    login: "/auth/login",
  },

  errorpage: "*",
} as const;

export const legacy = {
  ...routes,
  notFound: routes.errorpage,
} as const;
