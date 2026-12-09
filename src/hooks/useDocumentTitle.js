import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · CinéTech` : 'CinéTech — Gestion de films';
  }, [title]);
}
