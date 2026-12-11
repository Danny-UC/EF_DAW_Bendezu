import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

const ToastContext = createContext(null);

/**
 * Proveedor global de notificaciones (Toast).
 * Expone `showToast(mensaje, severidad)` a cualquier componente.
 */
export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'success',
    id: 0,
  });

  const showToast = useCallback((message, severity = 'success') => {
    setToast((previous) => ({
      open: true,
      message,
      severity,
      id: previous.id + 1,
    }));
  }, []);

  const hideToast = useCallback((_event, reason) => {
    if (reason === 'clickaway') return;
    setToast((previous) => ({ ...previous, open: false }));
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Snackbar
        key={toast.id}
        open={toast.open}
        autoHideDuration={5000}
        onClose={hideToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        sx={{ zIndex: (theme) => theme.zIndex.modal + 10 }}
      >
        <Alert
          onClose={hideToast}
          severity={toast.severity}
          variant="filled"
          elevation={6}
          data-testid="app-toast"
          sx={{
            width: '100%',
            minWidth: { xs: 'auto', sm: 320 },
            maxWidth: 460,
            alignItems: 'center',
            boxShadow: '0 16px 40px rgba(15, 35, 66, 0.25)',
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe utilizarse dentro de <ToastProvider>.');
  }
  return context;
};

export default ToastContext;
