import { useEffect } from 'react';

const DEFAULT_TITLE = 'Design Dazz | 3D Interior Design Studio';

export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Design Dazz` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
};
