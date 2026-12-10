import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import FavoritesProvider from './context/FavoritesProvider.jsx';
import NotificationProvider from './context/NotificationProvider.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <NotificationProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </NotificationProvider>
    </BrowserRouter>
  </StrictMode>,
);
