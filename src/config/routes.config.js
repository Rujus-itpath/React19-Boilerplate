// Route configuration
export const routes = {
  home: {
    path: '/',
    name: 'Home',
    protected: false,
  },
  login: {
    path: '/login',
    name: 'Login',
    protected: false,
    publicOnly: true,
  },
  register: {
    path: '/register',
    name: 'Register',
    protected: false,
    publicOnly: true,
  },
  profile: {
    path: '/profile',
    name: 'Profile',
    protected: true,
  },
  jobs: {
    path: '/jobs',
    name: 'Jobs',
    protected: true,
  },
  jobDetail: {
    path: '/jobs/:id',
    name: 'Job Detail',
    protected: true,
  },
  notFound: {
    path: '/404',
    name: 'Not Found',
    protected: false,
  },
};

export const getRoutePath = (routeName, params = {}) => {
  const route = routes[routeName];
  if (!route) return '/';
  
  let path = route.path;
  Object.keys(params).forEach((key) => {
    path = path.replace(`:${key}`, params[key]);
  });
  
  return path;
};
