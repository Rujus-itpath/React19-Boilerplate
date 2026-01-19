# React 19 Boilerplate - Quick Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   - Copy `.env.example` to `.env`
   - Update the API base URL as needed

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Key Files to Customize

### 1. API Configuration
- `src/config/env.js` - Environment variables
- `src/services/apiClient.js` - Axios configuration
- `src/services/interceptors.js` - Request/response interceptors

### 2. Authentication
- `src/features/auth/` - Complete auth implementation
- Update API endpoints in `auth.constants.js`
- Customize login/register forms in `components/`

### 3. Routing
- `src/app/routes/AppRoutes.jsx` - Add/remove routes
- `src/config/routes.config.js` - Route configuration

### 4. Redux Store
- `src/store/rootReducer.js` - Add new feature reducers
- Create new slices in `src/features/[feature]/store/`

### 5. Styling
- `src/assets/styles/variables.css` - CSS custom properties
- `src/assets/styles/globals.css` - Global styles
- Update color scheme, spacing, typography

## Adding a New Feature

1. Create feature folder: `src/features/[feature-name]/`
2. Add subdirectories:
   - `components/` - Feature UI components
   - `hooks/` - Custom hooks
   - `services/` - API calls
   - `store/` - Redux slice and selectors
   - `[feature].constants.js` - Constants
   - `__tests__/` - Tests

3. Create Redux slice in `store/[feature].slice.js`
4. Add reducer to `src/store/rootReducer.js`
5. Create API service in `services/[feature].api.js`
6. Add routes in `src/app/routes/AppRoutes.jsx`

## Project Structure Benefits

✅ **Scalable** - Feature-based organization
✅ **Maintainable** - Clear separation of concerns
✅ **Reusable** - Shared components and utilities
✅ **Type-safe** - Ready for TypeScript conversion
✅ **Testable** - Test directories in place
✅ **Modern** - React 19, Redux Toolkit, React Router v7

## Common Tasks

### Add a new page
1. Create component in `src/pages/`
2. Add route in `src/app/routes/AppRoutes.jsx`
3. Add to `routes.config.js` if needed

### Add a new UI component
1. Create in `src/components/ui/`
2. Follow existing component patterns
3. Use CSS classes from `globals.css`

### Add a new API endpoint
1. Add to feature's `[feature].constants.js`
2. Implement in `services/[feature].api.js`
3. Create Redux thunk in `store/[feature].slice.js`

### Update styles
1. Edit CSS variables in `assets/styles/variables.css`
2. Add global styles to `assets/styles/globals.css`
3. Use utility classes from `globals.css`

## Next Steps

- [ ] Install dependencies: `npm install`
- [ ] Setup `.env` file
- [ ] Update API endpoints to match your backend
- [ ] Customize authentication flow
- [ ] Add your features
- [ ] Update styling to match your brand
- [ ] Add tests
- [ ] Deploy!

## Resources

- [React 19 Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Router](https://reactrouter.com)
- [Vite](https://vitejs.dev)

Happy coding! 🚀
