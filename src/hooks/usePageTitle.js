import { useEffect } from 'react';
import { APP_NAME } from '../constants';

/** Mantiene sincronizado el título del documento con la vista actual. */
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : `${APP_NAME} · Gestión de eventos académicos`;
  }, [title]);
};

export default usePageTitle;
