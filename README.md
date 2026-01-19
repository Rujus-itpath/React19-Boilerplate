# React 19 Boilerplate

A modern, production-ready React 19 boilerplate with a scalable architecture using JavaScript.

## 🚀 Features

- ⚛️ **React 19** - Latest React version with concurrent features
- 🎨 **Modern UI Components** - Reusable button, input, modal, loader components
- 🔐 **Authentication** - Complete auth flow with login, register, protected routes
- 🗂️ **Feature-based Architecture** - Organized by domain features (auth, jobs, etc.)
- 🔄 **Redux Toolkit** - State management with slices and selectors
- 🛣️ **React Router v7** - Client-side routing with lazy loading
- 📡 **Axios** - HTTP client with interceptors for API calls
- 🎯 **Custom Hooks** - useAuth, useDebounce, useToggle, and more
- 🧰 **Utilities** - Helpers and validators for common operations
- 💅 **CSS Variables** - Consistent theming with CSS custom properties
- 📏 **ESLint & Prettier** - Code quality and formatting

## 📁 Project Structure

```
src/
├── app/                          # Application shell
│   ├── App.jsx                   # Root app component
│   ├── main.jsx                  # Application entry point
│   ├── layout/                   # Global layouts
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Sidebar.jsx
│   ├── routes/                   # Routing configuration
│   │   ├── AppRoutes.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── PublicRoute.jsx
│   └── providers/                # App providers
│       └── StoreProvider.jsx
│
├── components/                   # Reusable UI components
│   └── ui/
│       ├── Button.jsx
│       ├── Input.jsx
│       ├── Modal.jsx
│       └── Loader.jsx
│
├── features/                     # Domain features
│   ├── auth/                     # Authentication feature
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── auth.constants.js
│   │   └── __tests__/
│   └── jobs/                     # Jobs feature
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── jobs.constants.js
│       └── __tests__/
│
├── shared/                       # Cross-feature logic
│   ├── hooks/                    # Reusable hooks
│   ├── utils/                    # Helper functions
│   └── constants/                # App constants
│
├── services/                     # Core infrastructure
│   ├── apiClient.js              # Axios instance
│   └── interceptors.js           # Request/response interceptors
│
├── store/                        # Redux setup
│   ├── index.js                  # Store configuration
│   └── rootReducer.js            # Combined reducers
│
├── config/                       # Configuration files
│   ├── env.js                    # Environment variables
│   └── routes.config.js          # Routes configuration
│
├── pages/                        # Page components
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ProfilePage.jsx
│   ├── JobsPage.jsx
│   ├── JobDetailPage.jsx
│   └── NotFoundPage.jsx
│
└── assets/                       # Static assets
    └── styles/
        ├── globals.css           # Global styles
        └── variables.css         # CSS variables
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_ENABLE_AUTH=true
VITE_ENABLE_ANALYTICS=false
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🏗️ Architecture Patterns

### Feature-based Structure
Each feature (auth, jobs) contains:
- **components/** - Feature-specific UI components
- **hooks/** - Custom hooks for the feature
- **services/** - API calls and external services
- **store/** - Redux slices and selectors
- **constants.js** - Feature constants
- **__tests__/** - Unit and integration tests

### State Management
- **Redux Toolkit** for global state
- **React hooks** for local state
- **Selectors** for derived state

### Routing
- **Lazy loading** for code splitting
- **Protected routes** for authenticated pages
- **Public routes** redirect authenticated users

### API Layer
- Centralized **apiClient** with Axios
- **Interceptors** for auth tokens and error handling
- Automatic **token refresh** on 401 errors

## 🎨 Styling

The boilerplate uses plain CSS with CSS variables for theming:
- `variables.css` - Design tokens (colors, spacing, typography)
- `globals.css` - Global styles and utility classes

## 🔒 Authentication Flow

1. User logs in via `LoginForm`
2. Token stored in localStorage
3. Token attached to API requests via interceptor
4. Protected routes check auth status
5. Automatic token refresh on expiry

## 🧪 Testing

Test structure is scaffolded in `__tests__/` directories. Add your testing library of choice (Jest, Vitest, etc.).

## 📦 Production Build

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## 🤝 Contributing

Feel free to customize this boilerplate for your needs!

## 📝 License

MIT

