import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import StoreProvider from './providers/StoreProvider';
import AuthInitializer from './providers/AuthInitializer';
import '../index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <AuthInitializer>
        <App />
      </AuthInitializer>
    </StoreProvider>
  </StrictMode>
);
