import { useContext } from 'react';
import { NotificationContext } from '../context/notificationContext.js';

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification doit être utilisé dans <NotificationProvider>.');
  }
  return context;
}
