import { CssBaseline, ThemeProvider } from '@mui/material';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import theme from '../theme';
import { ToastProvider } from '../context/ToastContext';
import { DataProvider } from '../context/DataContext';

/**
 * Renderiza un componente con los providers globales de la aplicación.
 * `withData: false` se usa en pruebas de componentes que no consumen la API.
 */
export const renderWithProviders = (
  ui,
  { route = '/', withData = true, ...options } = {},
) => {
  const Wrapper = ({ children }) => (
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ToastProvider>
          {withData ? <DataProvider>{children}</DataProvider> : children}
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
};

export default renderWithProviders;
