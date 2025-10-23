export const routes = {
  home: '/',                        
  catalog: '/catalog',
  skills: '/skills/:skillId',                

  profile: {
    public: (id = ':id') => `/profile/${id}`,
    private: '/profile',
  },

  auth: {
    register: '/auth/register',
  },


  errorpage: '*',
} as const;


export const legacy = {
  ...routes,
  notFound: routes.errorpage,       
} as const;
