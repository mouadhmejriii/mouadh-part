import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · MYfilm` : 'MYfilm — Gestion de films';
  }, [title]);
}
