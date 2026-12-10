import { useCallback, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { NotificationContext } from './notificationContext.js';
import '../styles/notifications.css';

const DUREE_MS = 4500;

function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const dismiss = useCallback((id) => {
    setNotifications((liste) => liste.filter((n) => n.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setNotifications((liste) => [...liste, { id, message, type }]);
      setTimeout(() => dismiss(id), DUREE_MS);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <NotificationContext.Provider value={value}>
      {children}

      <div className="toasts" role="status" aria-live="polite">
        {notifications.map((n) => (
          <div key={n.id} className={`toast toast--${n.type}`}>
            <Icon name={n.type === 'success' ? 'check' : 'alert'} size={18} />
            <p>{n.message}</p>
            <button
              type="button"
              className="toast__close"
              onClick={() => dismiss(n.id)}
              aria-label="Fermer la notification"
            >
              <Icon name="close" size={16} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export default NotificationProvider;
