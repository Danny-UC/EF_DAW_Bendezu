import { createTheme } from '@mui/material/styles';

/**
 * Paleta institucional de EventAcad.
 * Se expone como token para reutilizarla en gráficos, chips y degradados.
 */
export const TOKENS = {
  primary: '#17427A',
  primaryDark: '#0B2545',
  primaryLight: '#2E6BB0',
  secondary: '#D97706',
  accent: '#F4B740',
  background: '#F4F7FC',
  surface: '#FFFFFF',
  surfaceAlt: '#FBFCFE',
  textPrimary: '#152238',
  textSecondary: '#5A6B85',
  border: '#E3EAF4',
  success: '#0F8A5F',
  warning: '#D97706',
  danger: '#C33B3B',
  info: '#2563A6',
  gradient: 'linear-gradient(135deg, #0B2545 0%, #17427A 58%, #2563A6 100%)',
  gradientSoft: 'linear-gradient(135deg, #E9F1FB 0%, #F7FAFF 100%)',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: TOKENS.primary,
      dark: TOKENS.primaryDark,
      light: TOKENS.primaryLight,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: TOKENS.secondary,
      contrastText: '#FFFFFF',
    },
    background: {
      default: TOKENS.background,
      paper: TOKENS.surface,
    },
    text: {
      primary: TOKENS.textPrimary,
      secondary: TOKENS.textSecondary,
    },
    success: { main: TOKENS.success },
    warning: { main: TOKENS.warning },
    error: { main: TOKENS.danger },
    info: { main: TOKENS.info },
    divider: TOKENS.border,
  },
  typography: {
    fontFamily:
      "'Inter', 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 800,
      letterSpacing: '-0.035em',
    },
    h2: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 800,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.025em',
    },
    h4: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: 0,
    },
    overline: {
      fontWeight: 700,
      letterSpacing: '0.12em',
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: TOKENS.background,
          color: TOKENS.textPrimary,
        },
        '::selection': {
          backgroundColor: 'rgba(23, 66, 122, 0.16)',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 42,
          paddingInline: 18,
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 8px 20px rgba(23, 66, 122, 0.22)',
          },
        },
        sizeLarge: { minHeight: 48, paddingInline: 24 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: 10 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          border: `1px solid ${TOKENS.border}`,
          boxShadow: '0 12px 34px rgba(15, 35, 66, 0.05)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${TOKENS.border}`,
          boxShadow: '0 12px 34px rgba(15, 35, 66, 0.05)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: '#FFFFFF',
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontWeight: 500 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: '#F7F9FD',
          color: TOKENS.textSecondary,
          fontWeight: 700,
          fontSize: '0.75rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          borderBottom: `1px solid ${TOKENS.border}`,
        },
        root: {
          borderBottom: `1px solid ${TOKENS.border}`,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 18 },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
  },
});

export default theme;
